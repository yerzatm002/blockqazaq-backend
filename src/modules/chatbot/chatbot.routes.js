const express = require("express");

const chatbotController = require("./chatbot.controller");
const validate = require("../../middlewares/validate.middleware");
const { chatSchema } = require("./chatbot.validation");

const router = express.Router();

router.post(
  "/",
  validate(chatSchema),
  chatbotController.askChatbot
);

module.exports = router;