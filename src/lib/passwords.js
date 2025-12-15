const bcrypt = require("bcryptjs");

async function hashPassword(plainText) {
  return bcrypt.hash(plainText, 12);
}

async function verifyPassword(plainText, passwordHash) {
  return bcrypt.compare(plainText, passwordHash);
}

module.exports = { hashPassword, verifyPassword };
