const prisma = require("../../config/prisma");

async function getModules(userId) {
  const modules = await prisma.module.findMany({
    orderBy: {
      order: "asc",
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
          duration: true,
        },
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

  return modules.map((module) => {
    const progress = module.progress[0] || null;

    return {
      id: module.id,
      title: module.title,
      description: module.description,
      order: module.order,
      lesson: module.lessons[0] || null,
      status: {
        completed: progress ? progress.completed : false,
        score: progress ? progress.score : null,
        completedAt: progress ? progress.completedAt : null,
      },
    };
  });
}

async function getModuleById(moduleId, userId) {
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
          duration: true,
          keywords: true,
        },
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

  const progress = module.progress[0] || null;

  return {
    id: module.id,
    title: module.title,
    description: module.description,
    order: module.order,
    lessons: module.lessons,
    status: {
      completed: progress ? progress.completed : false,
      score: progress ? progress.score : null,
      completedAt: progress ? progress.completedAt : null,
    },
  };
}

module.exports = {
  getModules,
  getModuleById,
};