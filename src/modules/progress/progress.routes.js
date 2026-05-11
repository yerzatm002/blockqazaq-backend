const express = require("express");

const progressController = require("./progress.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  progressController.getUserProgress
);

router.get(
  "/:moduleId",
  authMiddleware,
  progressController.getProgressByModuleId
);

module.exports = router;