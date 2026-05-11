require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const modules = require("./data/modules.json");
const lessons = require("./data/lessons.json");
const quizzes = require("./data/quizzes.json");
const chatbotKnowledge = require("./data/chatbotKnowledge.json");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("Seed started...");

  await prisma.chatbotLog.deleteMany();
  await prisma.chatbotKnowledge.deleteMany();
  await prisma.quizOption.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.module.deleteMany();

  const moduleMap = {};

  for (const item of modules) {
    const createdModule = await prisma.module.create({
      data: {
        title: item.title,
        description: item.description,
        order: item.order,
      },
    });

    moduleMap[item.key] = createdModule.id;
  }

  for (const item of lessons) {
    await prisma.lesson.create({
      data: {
        moduleId: moduleMap[item.moduleKey],
        title: item.title,
        content: item.content,
        keywords: item.keywords,
        duration: item.duration,
      },
    });
  }

  for (const item of quizzes) {
    const question = await prisma.quizQuestion.create({
      data: {
        moduleId: moduleMap[item.moduleKey],
        question: item.question,
        correctAnswer: item.correctAnswer,
      },
    });

    for (const option of item.options) {
      await prisma.quizOption.create({
        data: {
          questionId: question.id,
          text: option,
        },
      });
    }
  }

  for (const item of chatbotKnowledge) {
    await prisma.chatbotKnowledge.create({
      data: {
        moduleId: moduleMap[item.moduleKey] || null,
        keywords: item.keywords,
        answer: item.answer,
        language: item.language || "kk",
      },
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });