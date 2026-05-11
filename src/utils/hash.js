const crypto = require("crypto");

function generateCertificateHash({
  certificateId,
  userId,
  fullName,
  courseTitle,
  issuedAt,
}) {
  const rawData = `${certificateId}|${userId}|${fullName}|${courseTitle}|${issuedAt}`;

  return crypto
    .createHash("sha256")
    .update(rawData)
    .digest("hex");
}

module.exports = {
  generateCertificateHash,
};