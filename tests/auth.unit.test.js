const { hashPassword, verifyPassword } = require("../src/lib/passwords");
const {
  signAccessToken,
  verifyAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require("../src/lib/tokens");

describe("auth primitives", () => {
  test("password hashing and verification", async () => {
    const hash = await hashPassword("super-secret");
    expect(hash).not.toEqual("super-secret");
    await expect(verifyPassword("super-secret", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong", hash)).resolves.toBe(false);
  });

  test("JWT access/refresh tokens verify", () => {
    const access = signAccessToken({ sub: "user_1" });
    const accessPayload = verifyAccessToken(access);
    expect(accessPayload.sub).toBe("user_1");

    const refresh = signRefreshToken({ sub: "user_1", sid: "sess_1" });
    const refreshPayload = verifyRefreshToken(refresh);
    expect(refreshPayload.sub).toBe("user_1");
    expect(refreshPayload.sid).toBe("sess_1");
  });
});
