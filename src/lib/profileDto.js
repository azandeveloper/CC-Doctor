const { prisma } = require("./prisma");

async function getProfileDtoByUserId(viewerUserId, userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  });

  if (!user || !user.profile) return null;

  const [followerCount, followingCount, isFollowing] = await Promise.all([
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
    viewerUserId
      ? prisma.follow
          .findUnique({
            where: {
              followerId_followingId: {
                followerId: viewerUserId,
                followingId: userId,
              },
            },
          })
          .then(Boolean)
      : false,
  ]);

  return {
    id: user.profile.id,
    userId: user.id,
    displayName: user.profile.displayName,
    handle: user.profile.handle,
    bio: user.profile.bio,
    avatarUrl: user.profile.avatarUrl,
    followerCount,
    followingCount,
    isFollowing: viewerUserId ? isFollowing : false,
  };
}

async function getProfileDtoByHandle(viewerUserId, handle) {
  const profile = await prisma.profile.findUnique({ where: { handle } });
  if (!profile) return null;
  return getProfileDtoByUserId(viewerUserId, profile.userId);
}

module.exports = { getProfileDtoByUserId, getProfileDtoByHandle };
