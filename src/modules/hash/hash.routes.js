const express = require("express");

const hashController = require("./hash.controller");
const validate = require("../../middlewares/validate.middleware");

const {
  generateHashSchema,
} = require("./hash.validation");

const router = express.Router();

router.post(
  "/generate",
  validate(generateHashSchema),
  hashController.generateHash
);

module.exports = router;