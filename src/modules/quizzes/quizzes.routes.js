const express = require("express");

const quizzesController = require("./quizzes.controller");
const validate = require("../../middlewares/validate.middleware");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const {
  submitQuizSchema,
} = require("./quizzes.validation");

const router = express.Router();

router.get(
  "/:moduleId",
  authMiddleware,
  quizzesController.getQuizByModuleId
);

router.post(
  "/:moduleId/submit",
  authMiddleware,
  validate(submitQuizSchema),
  quizzesController.submitQuiz
);

module.exports = router;