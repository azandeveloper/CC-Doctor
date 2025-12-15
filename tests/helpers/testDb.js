const path = require("path");
const os = require("os");
const fs = require("fs");
const crypto = require("crypto");
const { execSync } = require("child_process");

async function setupTestDb() {
  const id = crypto.randomBytes(8).toString("hex");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `cc-doctor-${id}-`));
  const dbPath = path.join(dir, "test.db");
  const dbUrl = `file:${dbPath}`;

  process.env.DATABASE_URL = dbUrl;

  execSync("npx prisma db push --skip-generate", {
    cwd: path.join(__dirname, "..", ".."),
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: dbUrl },
  });

  return {
    dbUrl,
    cleanup: () => {
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

module.exports = { setupTestDb };
