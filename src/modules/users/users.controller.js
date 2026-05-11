const usersService = require("./users.service");
const { successResponse } = require("../../utils/response");

async function profile(req, res, next) {
  try {
    const user = await usersService.getProfile(req.user.id);

    return successResponse(
      res,
      "Пайдаланушы профилі",
      {
        user,
      }
    );
  } catch (error) {
    next(error);
  }
}

async function dashboard(req, res, next) {
  try {
    const dashboardData = await usersService.getDashboard(req.user.id);

    return successResponse(
      res,
      "Жеке кабинет деректері",
      dashboardData
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  profile,
  dashboard,
};