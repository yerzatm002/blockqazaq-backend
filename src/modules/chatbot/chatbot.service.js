const axios = require("axios");

const prisma = require("../../config/prisma");
const { getFallbackAnswer } = require("./fallback.service");

const SYSTEM_PROMPT = `
Сен BlockQazaq Edu платформасының оқу көмекшісісің.
Сен тек блокчейн технологиялары, хэш, транзакция, консенсус, смарт-келісімшарт, цифрлық сертификат және осы платформадағы сабақтар бойынша қысқа әрі түсінікті жауап бересің.
Инвестициялық, қаржылық, заңдық кеңес берме.
Жауапты қазақ тілінде бер.
Егер сұрақ тақырыпқа қатысы жоқ болса, пайдаланушыға сабақ тақырыбы бойынша сұрақ қоюды ұсын.
`;

async function askChatbot({ question, userId = null }) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || "meta-llama/llama-3-8b-instruct";

    if (!apiKey) {
      throw new Error("OPENROUTER_API_KEY is missing");
    }

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: question,
          },
        ],
        temperature: 0.4,
        max_tokens: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.FRONTEND_URL || "http://localhost:3000",
          "X-Title": "BlockQazaq Edu",
        },
        timeout: 20000,
      }
    );

    const answer =
      response.data?.choices?.[0]?.message?.content ||
      "Кешіріңіз, жауап алу мүмкін болмады.";

    await saveChatbotLog({
      userId,
      question,
      answer,
      source: "OPENROUTER",
    });

    return {
      answer,
      source: "OPENROUTER",
    };
  } catch (error) {
    const fallbackAnswer = await getFallbackAnswer(question);

    await saveChatbotLog({
      userId,
      question,
      answer: fallbackAnswer,
      source: "FALLBACK",
    });

    return {
      answer: fallbackAnswer,
      source: "FALLBACK",
    };
  }
}

async function saveChatbotLog({ userId, question, answer, source }) {
  try {
    await prisma.chatbotLog.create({
      data: {
        userId,
        question,
        answer,
        source,
      },
    });
  } catch (error) {
    console.error("Chatbot log save failed:", error.message);
  }
}

module.exports = {
  askChatbot,
};