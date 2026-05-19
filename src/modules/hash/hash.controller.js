const hashService = require("./hash.service");
const { successResponse } = require("../../utils/response");

async function generateHash(req, res, next) {
  try {
    const result = hashService.generateSha256Hash(req.body.text);

    return successResponse(
      res,
      "SHA-256 хэш сәтті жасалды",
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  generateHash,
};