jest.setTimeout(30000);

process.env.NODE_ENV = "test";
process.env.JWT_ACCESS_SECRET ||= "test-access-secret";
process.env.JWT_REFRESH_SECRET ||= "test-refresh-secret";
process.env.JWT_REFRESH_TTL_SECONDS ||= String(60 * 60 * 24 * 30);
process.env.COOKIE_SECURE ||= "false";
