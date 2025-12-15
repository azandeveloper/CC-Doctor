const { PrismaClient } = require("@prisma/client");

process.env.DATABASE_URL ||= "file:./dev.db";

const prisma = global.__prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}

module.exports = { prisma };
