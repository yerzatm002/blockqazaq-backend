const express = require("express");

const certificatesController = require("./certificates.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post(
  "/generate",
  authMiddleware,
  certificatesController.generateCertificate
);

router.get(
  "/my",
  authMiddleware,
  certificatesController.getMyCertificate
);

router.get(
  "/verify/:certificateId",
  certificatesController.verifyCertificate
);

module.exports = router;