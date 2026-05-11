const prisma = require("../../config/prisma");

async function getProfile(userId) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    const error = new Error("Пайдаланушы табылмады");
    error.statusCode = 404;
    throw error;
  }

  return user;
}

async function getDashboard(userId) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      createdAt: true,
      progress: {
        select: {
          id: true,
          moduleId: true,
          score: true,
          completed: true,
          completedAt: true,
        },
      },
      certificates: {
        select: {
          id: true,
          courseTitle: true,
          certificateHash: true,
          blockchainStatus: true,
          txHash: true,
          issuedAt: true,
        },
        orderBy: {
          issuedAt: "desc",
        },
        take: 1,
      },
    },
  });

  if (!user) {
    const error = new Error("Пайдаланушы табылмады");
    error.statusCode = 404;
    throw error;
  }

  const totalModules = await prisma.module.count();

  const completedModules = user.progress.filter(
    (item) => item.completed === true
  ).length;

  const progressPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const certificate = user.certificates[0] || null;

  return {
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
    stats: {
      totalModules,
      completedModules,
      progressPercent,
    },
    certificate: certificate
      ? {
          id: certificate.id,
          courseTitle: certificate.courseTitle,
          certificateHash: certificate.certificateHash,
          blockchainStatus: certificate.blockchainStatus,
          txHash: certificate.txHash,
          issuedAt: certificate.issuedAt,
          available: true,
        }
      : {
          available: false,
          blockchainStatus: null,
        },
  };
}

module.exports = {
  getProfile,
  getDashboard,
};