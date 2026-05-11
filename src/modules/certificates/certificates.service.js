const crypto = require("crypto");

const prisma = require("../../config/prisma");
const { generateCertificateHash } = require("../../utils/hash");

const COURSE_TITLE = "BlockQazaq Edu";

async function generateCertificate(userId) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      certificates: {
        where: {
          courseTitle: COURSE_TITLE,
        },
        select: {
          id: true,
          courseTitle: true,
          certificateHash: true,
          blockchainStatus: true,
          txHash: true,
          issuedAt: true,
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

  if (user.certificates.length > 0) {
    return {
      certificate: user.certificates[0],
      alreadyExists: true,
    };
  }

  const totalModules = await prisma.module.count();

  const completedModules = await prisma.progress.count({
    where: {
      userId,
      completed: true,
    },
  });

  if (totalModules === 0) {
    const error = new Error("Курс модульдері табылмады");
    error.statusCode = 400;
    throw error;
  }

  if (completedModules < totalModules) {
    const error = new Error(
      `Сертификат алу үшін барлық модульді аяқтау керек. Аяқталған модульдер: ${completedModules}/${totalModules}`
    );
    error.statusCode = 403;
    throw error;
  }

  const certificateId = crypto.randomUUID();
  const issuedAt = new Date();

  const certificateHash = generateCertificateHash({
    certificateId,
    userId: user.id,
    fullName: user.fullName,
    courseTitle: COURSE_TITLE,
    issuedAt: issuedAt.toISOString(),
  });

  const certificate = await prisma.certificate.create({
    data: {
      id: certificateId,
      userId: user.id,
      courseTitle: COURSE_TITLE,
      certificateHash,
      blockchainStatus: "PENDING",
      issuedAt,
    },
    select: {
      id: true,
      courseTitle: true,
      certificateHash: true,
      blockchainStatus: true,
      txHash: true,
      issuedAt: true,
      user: {
        select: {
          id: true,
          fullName: true,
          email: true,
        },
      },
    },
  });

  return {
    certificate,
    alreadyExists: false,
  };
}

async function getMyCertificate(userId) {
  const certificate = await prisma.certificate.findFirst({
    where: {
      userId,
      courseTitle: COURSE_TITLE,
    },
    select: {
      id: true,
      courseTitle: true,
      certificateHash: true,
      blockchainStatus: true,
      txHash: true,
      issuedAt: true,
      user: {
        select: {
          id: true,
          fullName: true,
          email: true,
        },
      },
    },
    orderBy: {
      issuedAt: "desc",
    },
  });

  if (!certificate) {
    const error = new Error("Сертификат әлі жасалмаған");
    error.statusCode = 404;
    throw error;
  }

  return certificate;
}

async function verifyCertificate(certificateId) {
  const certificate = await prisma.certificate.findUnique({
    where: {
      id: certificateId,
    },
    select: {
      id: true,
      courseTitle: true,
      certificateHash: true,
      blockchainStatus: true,
      txHash: true,
      issuedAt: true,
      user: {
        select: {
          fullName: true,
          email: true,
        },
      },
    },
  });

  if (!certificate) {
    return {
      valid: false,
      certificate: null,
      message: "Сертификат табылмады",
    };
  }

  return {
    valid: true,
    certificate,
    message: "Сертификат табылды",
  };
}

module.exports = {
  generateCertificate,
  getMyCertificate,
  verifyCertificate,
};