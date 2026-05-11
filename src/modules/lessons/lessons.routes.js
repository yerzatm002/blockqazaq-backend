const express = require("express");

const lessonsController = require("./lessons.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get(
  "/:moduleId",
  authMiddleware,
  lessonsController.getLessonByModuleId
);

module.exports = router;