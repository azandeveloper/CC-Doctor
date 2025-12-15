const {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  verifyAccessToken,
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
  setAuthCookies,
} = require("../lib/tokens");
const { createSession, deleteSession, getValidSession } = require("../lib/sessions");

async function attemptRefresh(req, res) {
  const refreshToken = req.cookies?.[REFRESH_COOKIE];
  if (!refreshToken) return null;

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    return null;
  }

  const userId = payload?.sub;
  const sessionId = payload?.sid;
  if (!userId || !sessionId) return null;

  const session = await getValidSession(sessionId);
  if (!session || session.userId !== userId) return null;

  await deleteSession(sessionId);
  const newSession = await createSession(userId);

  const access = signAccessToken({ sub: userId });
  const refresh = signRefreshToken({ sub: userId, sid: newSession.id });
  setAuthCookies(res, access, refresh);

  return userId;
}

function attachAuth(req, res, next) {
  Promise.resolve()
    .then(async () => {
      req.auth = null;

      const accessToken = req.cookies?.[ACCESS_COOKIE];
      if (accessToken) {
        try {
          const payload = verifyAccessToken(accessToken);
          if (payload?.sub) {
            req.auth = { userId: payload.sub };
            return;
          }
        } catch {
          // ignored
        }
      }

      const userId = await attemptRefresh(req, res);
      if (userId) {
        req.auth = { userId };
      }
    })
    .then(() => next())
    .catch(next);
}

function requireApiAuth(req, res, next) {
  if (!req.auth?.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function requirePageAuth(req, res, next) {
  if (!req.auth?.userId) {
    const nextUrl = encodeURIComponent(req.originalUrl || "/");
    return res.redirect(`/login?next=${nextUrl}`);
  }
  next();
}

module.exports = { attachAuth, requireApiAuth, requirePageAuth, attemptRefresh };
