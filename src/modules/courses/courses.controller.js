const coursesService = require("./courses.service");
const { successResponse } = require("../../utils/response");

async function getModules(req, res, next) {
  try {
    const modules = await coursesService.getModules(req.user.id);

    return successResponse(
      res,
      "Модульдер тізімі",
      {
        modules,
      }
    );
  } catch (error) {
    next(error);
  }
}

async function getModuleById(req, res, next) {
  try {
    const module = await coursesService.getModuleById(
      req.params.id,
      req.user.id
    );

    return successResponse(
      res,
      "Модуль деректері",
      {
        module,
      }
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getModules,
  getModuleById,
};