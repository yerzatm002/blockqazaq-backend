const prisma = require("../../config/prisma");

async function getUserProgress(userId) {
  const totalModules = await prisma.module.count();

  const progressRecords = await prisma.progress.findMany({
    where: {
      userId,
    },
    select: {
      id: true,
      moduleId: true,
      score: true,
      completed: true,
      completedAt: true,
      module: {
        select: {
          id: true,
          title: true,
          description: true,
          order: true,
        },
      },
    },
    orderBy: {
      module: {
        order: "asc",
      },
    },
  });

  const completedModules = progressRecords.filter(
    (item) => item.completed === true
  ).length;

  const progressPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  return {
    summary: {
      totalModules,
      completedModules,
      progressPercent,
    },
    progress: progressRecords.map((item) => ({
      id: item.id,
      moduleId: item.moduleId,
      moduleTitle: item.module.title,
      moduleDescription: item.module.description,
      moduleOrder: item.module.order,
      score: item.score,
      completed: item.completed,
      completedAt: item.completedAt,
    })),
  };
}

async function getProgressByModuleId(userId, moduleId) {
  const module = await prisma.module.findUnique({
    where: {
      id: moduleId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      order: true,
    },
  });

  if (!module) {
    const error = new Error("Модуль табылмады");
    error.statusCode = 404;
    throw error;
  }

  const progress = await prisma.progress.findUnique({
    where: {
      userId_moduleId: {
        userId,
        moduleId,
      },
    },
    select: {
      id: true,
      score: true,
      completed: true,
      completedAt: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return {
    module,
    progress: progress
      ? {
          id: progress.id,
          score: progress.score,
          completed: progress.completed,
          completedAt: progress.completedAt,
          createdAt: progress.createdAt,
          updatedAt: progress.updatedAt,
        }
      : {
          id: null,
          score: null,
          completed: false,
          completedAt: null,
          createdAt: null,
          updatedAt: null,
        },
  };
}

module.exports = {
  getUserProgress,
  getProgressByModuleId,
};