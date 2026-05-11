const prisma = require("../../config/prisma");

async function getLessonByModuleId(moduleId, userId) {
  const module = await prisma.module.findUnique({
    where: {
      id: moduleId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      order: true,
      lessons: {
        select: {
          id: true,
          title: true,
          content: true,
          keywords: true,
          duration: true,
        },
        take: 1,
      },
      questions: {
        select: {
          id: true,
        },
        take: 1,
      },
      progress: {
        where: {
          userId,
        },
        select: {
          score: true,
          completed: true,
          completedAt: true,
        },
        take: 1,
      },
    },
  });

  if (!module) {
    const error = new Error("Модуль табылмады");
    error.statusCode = 404;
    throw error;
  }

  const lesson = module.lessons[0];

  if (!lesson) {
    const error = new Error("Сабақ табылмады");
    error.statusCode = 404;
    throw error;
  }

  const progress = module.progress[0] || null;

  return {
    module: {
      id: module.id,
      title: module.title,
      description: module.description,
      order: module.order,
    },
    lesson: {
      id: lesson.id,
      title: lesson.title,
      content: lesson.content,
      keywords: lesson.keywords,
      duration: lesson.duration,
    },
    nextTest: {
      moduleId: module.id,
      available: module.questions.length > 0,
    },
    status: {
      completed: progress ? progress.completed : false,
      score: progress ? progress.score : null,
      completedAt: progress ? progress.completedAt : null,
    },
  };
}

module.exports = {
  getLessonByModuleId,
};