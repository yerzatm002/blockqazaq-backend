const progressService = require("./progress.service");
const { successResponse } = require("../../utils/response");

async function getUserProgress(req, res, next) {
  try {
    const result = await progressService.getUserProgress(req.user.id);

    return successResponse(
      res,
      "Пайдаланушы прогресі",
      result
    );
  } catch (error) {
    next(error);
  }
}

async function getProgressByModuleId(req, res, next) {
  try {
    const result = await progressService.getProgressByModuleId(
      req.user.id,
      req.params.moduleId
    );

    return successResponse(
      res,
      "Модуль бойынша прогресс",
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getUserProgress,
  getProgressByModuleId,
};