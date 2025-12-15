const supertest = require("supertest");
const { setupTestDb } = require("./helpers/testDb");

let cleanup;
let prisma;
let app;
let createAppImported;

beforeAll(async () => {
  const setup = await setupTestDb();
  cleanup = setup.cleanup;

  // Use a very short access token TTL to force refresh flow.
  process.env.JWT_ACCESS_TTL_SECONDS = "1";

  // Import after DATABASE_URL is set.
  ({ prisma } = require("../src/lib/prisma"));
  ({ createApp: createAppImported } = require("../src/app"));
  app = createAppImported();
});

afterAll(async () => {
  await prisma.$disconnect();
  cleanup();
});

describe("e2e happy paths", () => {
  test("register, login, edit profile, follow/unfollow, refresh, password reset", async () => {
    const agent1 = supertest.agent(app);

    const signup1 = await agent1.post("/api/auth/signup").send({
      email: "alice@example.com",
      password: "password123",
      displayName: "Alice",
      handle: "alice",
    });
    expect(signup1.status).toBe(201);

    const me1 = await agent1.get("/api/auth/session");
    expect(me1.status).toBe(200);
    expect(me1.body.profile.handle).toBe("alice");

    const update = await agent1.put("/api/profiles/me").send({ bio: "hello" });
    expect(update.status).toBe(200);
    expect(update.body.profile.bio).toBe("hello");

    const agent2 = supertest.agent(app);
    const signup2 = await agent2.post("/api/auth/signup").send({
      email: "bob@example.com",
      password: "password123",
      displayName: "Bob",
      handle: "bob",
    });
    expect(signup2.status).toBe(201);

    const follow = await agent1.post("/api/follow/bob");
    expect(follow.status).toBe(200);
    expect(follow.body.profile.isFollowing).toBe(true);

    const bobProfile = await agent1.get("/api/profiles/bob");
    expect(bobProfile.status).toBe(200);
    expect(bobProfile.body.profile.followerCount).toBe(1);
    expect(bobProfile.body.profile.isFollowing).toBe(true);

    const unfollow = await agent1.delete("/api/follow/bob");
    expect(unfollow.status).toBe(200);

    const bobAfter = await agent1.get("/api/profiles/bob");
    expect(bobAfter.body.profile.followerCount).toBe(0);
    expect(bobAfter.body.profile.isFollowing).toBe(false);

    // Wait for access token to expire then verify session still works via refresh.
    await new Promise((r) => setTimeout(r, 1100));
    const sessionAfterExpiry = await agent1.get("/api/auth/session");
    expect(sessionAfterExpiry.status).toBe(200);
    expect(sessionAfterExpiry.body.profile.handle).toBe("alice");

    // Password reset
    const resetReq = await agent1.post("/api/auth/password-reset/request").send({
      email: "alice@example.com",
    });
    expect(resetReq.status).toBe(200);
    expect(resetReq.body.token).toBeTruthy();

    const resetConfirm = await agent1
      .post("/api/auth/password-reset/confirm")
      .send({ token: resetReq.body.token, newPassword: "newpassword123" });
    expect(resetConfirm.status).toBe(200);

    const agent1b = supertest.agent(app);
    const loginOld = await agent1b.post("/api/auth/login").send({
      email: "alice@example.com",
      password: "password123",
    });
    expect(loginOld.status).toBe(401);

    const loginNew = await agent1b.post("/api/auth/login").send({
      email: "alice@example.com",
      password: "newpassword123",
    });
    expect(loginNew.status).toBe(200);

    // Ensure cannot follow self
    const selfFollow = await agent1b.post("/api/follow/alice");
    expect(selfFollow.status).toBe(400);
  });
});
