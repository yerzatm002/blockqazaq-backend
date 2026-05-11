const authService = require("./auth.service");
const { successResponse } = require("../../utils/response");

async function register(req, res, next) {
  try {
    const result = await authService.registerUser(req.body);

    return successResponse(
      res,
      "Пайдаланушы сәтті тіркелді",
      result,
      201
    );
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.loginUser(req.body);

    return successResponse(
      res,
      "Жүйеге сәтті кірдіңіз",
      result
    );
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  return successResponse(
    res,
    "Пайдаланушы деректері",
    {
      user: req.user,
    }
  );
}

module.exports = {
  register,
  login,
  me,
};