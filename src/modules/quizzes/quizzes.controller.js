const quizzesService = require("./quizzes.service");
const { successResponse } = require("../../utils/response");

async function getQuizByModuleId(req, res, next) {
  try {
    const result = await quizzesService.getQuizByModuleId(req.params.moduleId);

    return successResponse(
      res,
      "Тест сұрақтары",
      result
    );
  } catch (error) {
    next(error);
  }
}

async function submitQuiz(req, res, next) {
  try {
    const result = await quizzesService.submitQuiz(
      req.params.moduleId,
      req.user.id,
      req.body.answers
    );

    return successResponse(
      res,
      "Тест нәтижесі сақталды",
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getQuizByModuleId,
  submitQuiz,
};