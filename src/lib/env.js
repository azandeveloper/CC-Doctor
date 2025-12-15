require("dotenv").config();

function getBooleanEnv(name, defaultValue) {
  const raw = process.env[name];
  if (raw == null) return defaultValue;
  return raw === "true";
}

function getConfig() {
  return {
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET || "dev-access-secret",
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "dev-refresh-secret",
    jwtAccessTtlSeconds: Number(
      process.env.JWT_ACCESS_TTL_SECONDS || String(60 * 15)
    ),
    jwtRefreshTtlSeconds: Number(
      process.env.JWT_REFRESH_TTL_SECONDS || String(60 * 60 * 24 * 30)
    ),
    cookieSecure: getBooleanEnv(
      "COOKIE_SECURE",
      process.env.NODE_ENV === "production"
    ),
  };
}

module.exports = { getConfig };
