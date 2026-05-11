const lessonsService = require("./lessons.service");
const { successResponse } = require("../../utils/response");

async function getLessonByModuleId(req, res, next) {
  try {
    const result = await lessonsService.getLessonByModuleId(
      req.params.moduleId,
      req.user.id
    );

    return successResponse(
      res,
      "Сабақ деректері",
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getLessonByModuleId,
};