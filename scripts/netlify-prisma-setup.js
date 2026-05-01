const { execFileSync } = require("node:child_process");

if (!process.env.DATABASE_URL) {
  console.log("DATABASE_URL not found. Skipping Prisma database setup.");
  process.exit(0);
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";

console.log("DATABASE_URL found. Applying Prisma schema to Postgres...");
execFileSync(npx, ["prisma", "db", "push", "--accept-data-loss"], { stdio: "inherit" });

console.log("Prisma database setup complete.");
