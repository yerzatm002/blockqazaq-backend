const express = require("express");

const usersController = require("./users.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get(
  "/profile",
  authMiddleware,
  usersController.profile
);

router.get(
  "/dashboard",
  authMiddleware,
  usersController.dashboard
);

module.exports = router;