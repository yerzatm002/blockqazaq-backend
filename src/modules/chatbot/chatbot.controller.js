const chatbotService = require("./chatbot.service");
const { successResponse } = require("../../utils/response");

async function askChatbot(req, res, next) {
  try {
    const result = await chatbotService.askChatbot({
      question: req.body.question,
      userId: req.user ? req.user.id : null,
    });

    return successResponse(
      res,
      "AI көмекші жауабы",
      result
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  askChatbot,
};