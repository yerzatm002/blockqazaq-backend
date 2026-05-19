const crypto = require("crypto");

function generateSha256Hash(text) {
  const hash = crypto
    .createHash("sha256")
    .update(text)
    .digest("hex");

  return {
    originalText: text,
    hash,
    algorithm: "SHA-256",
    length: hash.length,
  };
}

module.exports = {
  generateSha256Hash,
};