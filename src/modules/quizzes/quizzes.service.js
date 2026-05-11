const prisma = require("../../config/prisma");

async function getQuizByModuleId(moduleId) {
  const module = await prisma.module.findUnique({
    where: {
      id: moduleId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      order: true,
      questions: {
        select: {
          id: true,
          question: true,
          options: {
            select: {
              id: true,
              text: true,
            },
            orderBy: {
              createdAt: "asc",
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  if (!module) {
    const error = new Error("Модуль табылмады");
    error.statusCode = 404;
    throw error;
  }

  if (!module.questions || module.questions.length === 0) {
    const error = new Error("Бұл модуль үшін тест табылмады");
    error.statusCode = 404;
    throw error;
  }

  return {
    module: {
      id: module.id,
      title: module.title,
      description: module.description,
      order: module.order,
    },
    quiz: {
      totalQuestions: module.questions.length,
      passingScore: 60,
      questions: module.questions.map((question) => ({
        id: question.id,
        question: question.question,
        options: question.options.map((option) => ({
          id: option.id,
          text: option.text,
        })),
      })),
    },
  };
}

async function submitQuiz(moduleId, userId, answers) {
  const module = await prisma.module.findUnique({
    where: {
      id: moduleId,
    },
    select: {
      id: true,
      title: true,
      questions: {
        select: {
          id: true,
          question: true,
          correctAnswer: true,
        },
      },
    },
  });

  if (!module) {
    const error = new Error("Модуль табылмады");
    error.statusCode = 404;
    throw error;
  }

  if (!module.questions || module.questions.length === 0) {
    const error = new Error("Бұл модуль үшін тест табылмады");
    error.statusCode = 404;
    throw error;
  }

  const answerMap = new Map();

  for (const item of answers) {
    answerMap.set(item.questionId, item.answer);
  }

  let correctCount = 0;

  const details = module.questions.map((question) => {
    const userAnswer = answerMap.get(question.id) || null;
    const isCorrect = userAnswer === question.correctAnswer;

    if (isCorrect) {
      correctCount++;
    }

    return {
      questionId: question.id,
      question: question.question,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
    };
  });

  const totalQuestions = module.questions.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const completed = score >= 60;

  const progress = await prisma.progress.upsert({
    where: {
      userId_moduleId: {
        userId,
        moduleId,
      },
    },
    update: {
      score,
      completed,
      completedAt: completed ? new Date() : null,
    },
    create: {
      userId,
      moduleId,
      score,
      completed,
      completedAt: completed ? new Date() : null,
    },
  });

  return {
    module: {
      id: module.id,
      title: module.title,
    },
    result: {
      totalQuestions,
      correctCount,
      wrongCount: totalQuestions - correctCount,
      score,
      passingScore: 60,
      completed,
    },
    progress: {
      id: progress.id,
      score: progress.score,
      completed: progress.completed,
      completedAt: progress.completedAt,
    },
    details,
  };
}

module.exports = {
  getQuizByModuleId,
  submitQuiz,
};