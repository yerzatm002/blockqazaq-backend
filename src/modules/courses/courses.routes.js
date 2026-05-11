const express = require("express");

const coursesController = require("./courses.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  coursesController.getModules
);

router.get(
  "/:id",
  authMiddleware,
  coursesController.getModuleById
);

module.exports = router;