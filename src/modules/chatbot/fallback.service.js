const prisma = require("../../config/prisma");

const DEFAULT_FALLBACK_ANSWER =
  "Кешіріңіз, қазір AI қызметіне қосылу мүмкін болмады. Сұрағыңызды блокчейн, хэш, транзакция немесе смарт-келісімшарт тақырыбы бойынша қайта қойып көріңіз.";

async function getFallbackAnswer(question) {
  const normalizedQuestion = question.toLowerCase();

  const knowledgeList = await prisma.chatbotKnowledge.findMany({
    select: {
      id: true,
      keywords: true,
      answer: true,
      language: true,
      moduleId: true,
    },
  });

  const matchedKnowledge = knowledgeList.find((item) => {
    return item.keywords.some((keyword) =>
      normalizedQuestion.includes(keyword.toLowerCase())
    );
  });

  if (!matchedKnowledge) {
    return DEFAULT_FALLBACK_ANSWER;
  }

  return matchedKnowledge.answer;
}

module.exports = {
  getFallbackAnswer,
  DEFAULT_FALLBACK_ANSWER,
};