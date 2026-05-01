const nextJest = require("next/jest.js");

const createJestConfig = nextJest({
  // Path to your Next.js app, used to load next.config.js and .env files
  dir: "./",
});

/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
};

module.exports = createJestConfig(config);
