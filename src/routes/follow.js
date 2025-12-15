const express = require("express");
const { prisma } = require("../lib/prisma");
const { getProfileDtoByHandle } = require("../lib/profileDto");
const { requireApiAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/:handle", requireApiAuth, async (req, res, next) => {
  try {
    const targetProfile = await prisma.profile.findUnique({
      where: { handle: req.params.handle },
    });

    if (!targetProfile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    if (targetProfile.userId === req.auth.userId) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    try {
      await prisma.follow.create({
        data: {
          followerId: req.auth.userId,
          followingId: targetProfile.userId,
        },
      });
    } catch (err) {
      if (err.code === "P2002") {
        return res.status(409).json({ error: "Already following" });
      }
      throw err;
    }

    const profile = await getProfileDtoByHandle(req.auth.userId, req.params.handle);
    return res.status(200).json({ profile });
  } catch (err) {
    return next(err);
  }
});

router.delete("/:handle", requireApiAuth, async (req, res, next) => {
  try {
    const targetProfile = await prisma.profile.findUnique({
      where: { handle: req.params.handle },
    });

    if (!targetProfile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    if (targetProfile.userId === req.auth.userId) {
      return res.status(400).json({ error: "Cannot unfollow yourself" });
    }

    try {
      await prisma.follow.delete({
        where: {
          followerId_followingId: {
            followerId: req.auth.userId,
            followingId: targetProfile.userId,
          },
        },
      });
    } catch (err) {
      if (err.code !== "P2025") throw err;
    }

    const profile = await getProfileDtoByHandle(req.auth.userId, req.params.handle);
    return res.status(200).json({ profile });
  } catch (err) {
    return next(err);
  }
});

module.exports = { followRouter: router };
