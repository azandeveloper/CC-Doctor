const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");

const { attachAuth, requirePageAuth } = require("./middleware/auth");
const { authRouter } = require("./routes/auth");
const { profilesRouter } = require("./routes/profiles");
const { followRouter } = require("./routes/follow");
const { getProfileDtoByUserId, getProfileDtoByHandle } = require("./lib/profileDto");

function createApp() {
  const app = express();

  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "..", "views"));

  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieParser());
  app.use(express.static(path.join(__dirname, "..", "public")));

  app.use(attachAuth);

  app.use(async (req, res, next) => {
    try {
      if (req.auth?.userId) {
        res.locals.viewerProfile = await getProfileDtoByUserId(req.auth.userId, req.auth.userId);
      } else {
        res.locals.viewerProfile = null;
      }
      next();
    } catch (err) {
      next(err);
    }
  });

  app.get("/", (req, res) => {
    res.render("home", { viewer: res.locals.viewerProfile });
  });

  app.get("/signup", (req, res) => {
    res.render("signup", { nextUrl: req.query.next || "/me" });
  });

  app.get("/login", (req, res) => {
    res.render("login", { nextUrl: req.query.next || "/me" });
  });

  app.get("/me", requirePageAuth, (req, res) => {
    res.render("me", { viewer: res.locals.viewerProfile });
  });

  app.get("/u/:handle", async (req, res, next) => {
    try {
      const profile = await getProfileDtoByHandle(req.auth?.userId || null, req.params.handle);
      if (!profile) return res.status(404).send("Not found");
      res.render("profile", { viewer: res.locals.viewerProfile, profile });
    } catch (err) {
      next(err);
    }
  });

  app.use("/api/auth", authRouter);
  app.use("/api/profiles", profilesRouter);
  app.use("/api/follow", followRouter);

  // Simple JSON error handler for API + basic HTML fallback
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const isApi = req.path.startsWith("/api/");
    const status = err.statusCode || err.status || 400;

    if (isApi) {
      return res.status(status).json({ error: err.message || "Bad Request" });
    }

    return res.status(status).send(err.message || "Bad Request");
  });

  return app;
}

module.exports = { createApp };
