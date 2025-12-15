const express = require("express");
const { z } = require("zod");
const { prisma } = require("../lib/prisma");
const { isValidHandle } = require("../lib/handles");
const { getProfileDtoByHandle, getProfileDtoByUserId } = require("../lib/profileDto");
const { requireApiAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/me", requireApiAuth, async (req, res, next) => {
  try {
    const profile = await getProfileDtoByUserId(req.auth.userId, req.auth.userId);
    return res.status(200).json({ profile });
  } catch (err) {
    return next(err);
  }
});

router.put("/me", requireApiAuth, async (req, res, next) => {
  try {
    const schema = z
      .object({
        displayName: z.string().min(1).max(50).optional(),
        handle: z.string().optional(),
        bio: z.string().max(300).optional().nullable(),
        avatarUrl: z.string().url().optional().nullable(),
      })
      .refine((data) => Object.keys(data).length > 0, {
        message: "No fields provided",
      });

    const body = schema.parse(req.body);

    if (body.handle != null && !isValidHandle(body.handle)) {
      return res.status(400).json({ error: "Invalid handle" });
    }

    if (body.handle) {
      const existing = await prisma.profile.findUnique({
        where: { handle: body.handle },
      });
      if (existing && existing.userId !== req.auth.userId) {
        return res.status(409).json({ error: "Handle already taken" });
      }
    }

    await prisma.profile.upsert({
      where: { userId: req.auth.userId },
      create: {
        userId: req.auth.userId,
        displayName: body.displayName || "User",
        handle: body.handle || `user_${req.auth.userId.slice(-6)}`,
        bio: body.bio ?? undefined,
        avatarUrl: body.avatarUrl ?? undefined,
      },
      update: {
        displayName: body.displayName,
        handle: body.handle,
        bio: body.bio === null ? null : body.bio,
        avatarUrl: body.avatarUrl === null ? null : body.avatarUrl,
      },
    });

    const profile = await getProfileDtoByUserId(req.auth.userId, req.auth.userId);
    return res.status(200).json({ profile });
  } catch (err) {
    return next(err);
  }
});

router.get("/:handle", async (req, res, next) => {
  try {
    const profile = await getProfileDtoByHandle(req.auth?.userId || null, req.params.handle);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    return res.status(200).json({ profile });
  } catch (err) {
    return next(err);
  }
});

module.exports = { profilesRouter: router };
