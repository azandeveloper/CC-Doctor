const { prisma } = require("./prisma");
const { getConfig } = require("./env");

async function createSession(userId) {
  const { jwtRefreshTtlSeconds } = getConfig();
  const expiresAt = new Date(Date.now() + jwtRefreshTtlSeconds * 1000);
  return prisma.session.create({
    data: { userId, expiresAt },
  });
}

async function revokeSession(sessionId) {
  return prisma.session.updateMany({
    where: { id: sessionId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

async function deleteSession(sessionId) {
  return prisma.session.deleteMany({ where: { id: sessionId } });
}

async function getValidSession(sessionId) {
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session) return null;
  if (session.revokedAt) return null;
  if (session.expiresAt.getTime() <= Date.now()) return null;
  return session;
}

module.exports = { createSession, revokeSession, deleteSession, getValidSession };
