const express = require("express");
const { z } = require("zod");
const { prisma } = require("../lib/prisma");
const { hashPassword, verifyPassword } = require("../lib/passwords");
const { suggestHandleFromEmail, isValidHandle } = require("../lib/handles");
const { createSession, deleteSession } = require("../lib/sessions");
const {
  REFRESH_COOKIE,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  setAuthCookies,
  clearAuthCookies,
  generateResetToken,
  hashResetToken,
} = require("../lib/tokens");
const { getProfileDtoByUserId } = require("../lib/profileDto");
const { requireApiAuth, attemptRefresh } = require("../middleware/auth");

const router = express.Router();

async function generateUniqueHandle(baseHandle) {
  let candidate = baseHandle;
  if (!isValidHandle(candidate)) candidate = "user";

  for (let i = 0; i < 10; i += 1) {
    // eslint-disable-next-line no-await-in-loop
    const existing = await prisma.profile.findUnique({ where: { handle: candidate } });
    if (!existing) return candidate;
    candidate = `${baseHandle.slice(0, 16)}_${Math.floor(Math.random() * 1000)}`;
  }

  return `${baseHandle.slice(0, 12)}_${Date.now().toString().slice(-6)}`;
}

router.post("/signup", async (req, res, next) => {
  try {
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(8).max(200),
      displayName: z.string().min(1).max(50),
      handle: z.string().optional(),
    });

    const { email, password, displayName, handle } = schema.parse(req.body);

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }

    let finalHandle;

    if (handle) {
      if (!isValidHandle(handle)) {
        return res.status(400).json({ error: "Invalid handle" });
      }

      const existingHandle = await prisma.profile.findUnique({
        where: { handle },
      });
      if (existingHandle) {
        return res.status(409).json({ error: "Handle already taken" });
      }

      finalHandle = handle;
    } else {
      finalHandle = await generateUniqueHandle(suggestHandleFromEmail(email));
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        profile: {
          create: { displayName, handle: finalHandle },
        },
      },
    });

    const session = await createSession(user.id);

    const access = signAccessToken({ sub: user.id });
    const refresh = signRefreshToken({ sub: user.id, sid: session.id });
    setAuthCookies(res, access, refresh);

    const profile = await getProfileDtoByUserId(user.id, user.id);
    return res.status(201).json({ userId: user.id, profile });
  } catch (err) {
    return next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(1).max(200),
    });

    const { email, password } = schema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const session = await createSession(user.id);

    const access = signAccessToken({ sub: user.id });
    const refresh = signRefreshToken({ sub: user.id, sid: session.id });
    setAuthCookies(res, access, refresh);

    const profile = await getProfileDtoByUserId(user.id, user.id);
    return res.status(200).json({ userId: user.id, profile });
  } catch (err) {
    return next(err);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    if (refreshToken) {
      try {
        const payload = verifyRefreshToken(refreshToken);
        if (payload?.sid) {
          await deleteSession(payload.sid);
        }
      } catch {
        // ignore invalid refresh token
      }
    }

    clearAuthCookies(res);
    return res.status(200).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const userId = await attemptRefresh(req, res);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const profile = await getProfileDtoByUserId(userId, userId);
    return res.status(200).json({ userId, profile });
  } catch (err) {
    return next(err);
  }
});

router.get("/session", requireApiAuth, async (req, res, next) => {
  try {
    const profile = await getProfileDtoByUserId(req.auth.userId, req.auth.userId);
    return res.status(200).json({ userId: req.auth.userId, profile });
  } catch (err) {
    return next(err);
  }
});

router.post("/password-reset/request", async (req, res, next) => {
  try {
    const schema = z.object({ email: z.string().email() });
    const { email } = schema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(200).json({ ok: true });
    }

    const token = generateResetToken();
    const tokenHash = hashResetToken(token);
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    });

    if (process.env.NODE_ENV === "test") {
      return res.status(200).json({ ok: true, token });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

router.post("/password-reset/confirm", async (req, res, next) => {
  try {
    const schema = z.object({
      token: z.string().min(1),
      newPassword: z.string().min(8).max(200),
    });

    const { token, newPassword } = schema.parse(req.body);

    const tokenHash = hashResetToken(token);
    const record = await prisma.passwordResetToken.findFirst({
      where: {
        tokenHash,
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
    });

    if (!record) {
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    const passwordHash = await hashPassword(newPassword);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      prisma.session.deleteMany({ where: { userId: record.userId } }),
    ]);

    clearAuthCookies(res);
    return res.status(200).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

module.exports = { authRouter: router };
