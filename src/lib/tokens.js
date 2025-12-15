const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { getConfig } = require("./env");

const ACCESS_COOKIE = "access_token";
const REFRESH_COOKIE = "refresh_token";

function signAccessToken(payload) {
  const { jwtAccessSecret, jwtAccessTtlSeconds } = getConfig();
  return jwt.sign(payload, jwtAccessSecret, { expiresIn: jwtAccessTtlSeconds });
}

function signRefreshToken(payload) {
  const { jwtRefreshSecret, jwtRefreshTtlSeconds } = getConfig();
  return jwt.sign(payload, jwtRefreshSecret, { expiresIn: jwtRefreshTtlSeconds });
}

function verifyAccessToken(token) {
  const { jwtAccessSecret } = getConfig();
  return jwt.verify(token, jwtAccessSecret);
}

function verifyRefreshToken(token) {
  const { jwtRefreshSecret } = getConfig();
  return jwt.verify(token, jwtRefreshSecret);
}

function authCookieOptions(maxAgeSeconds) {
  const { cookieSecure } = getConfig();
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: cookieSecure,
    path: "/",
    maxAge: maxAgeSeconds * 1000,
  };
}

function setAccessCookie(res, accessToken) {
  const { jwtAccessTtlSeconds } = getConfig();
  res.cookie(ACCESS_COOKIE, accessToken, authCookieOptions(jwtAccessTtlSeconds));
}

function setRefreshCookie(res, refreshToken) {
  const { jwtRefreshTtlSeconds } = getConfig();
  res.cookie(
    REFRESH_COOKIE,
    refreshToken,
    authCookieOptions(jwtRefreshTtlSeconds)
  );
}

function setAuthCookies(res, accessToken, refreshToken) {
  setAccessCookie(res, accessToken);
  setRefreshCookie(res, refreshToken);
}

function clearAuthCookies(res) {
  res.clearCookie(ACCESS_COOKIE, { path: "/" });
  res.clearCookie(REFRESH_COOKIE, { path: "/" });
}

function generateResetToken() {
  return crypto.randomBytes(32).toString("hex");
}

function hashResetToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

module.exports = {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  setAccessCookie,
  setRefreshCookie,
  setAuthCookies,
  clearAuthCookies,
  generateResetToken,
  hashResetToken,
};
