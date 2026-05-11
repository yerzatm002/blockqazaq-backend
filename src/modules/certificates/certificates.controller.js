const certificatesService = require("./certificates.service");
const { successResponse } = require("../../utils/response");

async function generateCertificate(req, res, next) {
  try {
    const result = await certificatesService.generateCertificate(req.user.id);

    return successResponse(
      res,
      result.alreadyExists
        ? "Сертификат бұрын жасалған"
        : "Сертификат сәтті жасалды",
      result
    );
  } catch (error) {
    next(error);
  }
}

async function getMyCertificate(req, res, next) {
  try {
    const certificate = await certificatesService.getMyCertificate(req.user.id);

    return successResponse(
      res,
      "Пайдаланушы сертификаты",
      {
        certificate,
      }
    );
  } catch (error) {
    next(error);
  }
}

async function verifyCertificate(req, res, next) {
  try {
    const result = await certificatesService.verifyCertificate(
      req.params.certificateId
    );

    return successResponse(
      res,
      result.message,
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  generateCertificate,
  getMyCertificate,
  verifyCertificate,
};