import type { JestConfigWithTsJest } from "ts-jest";

const jestConfig: JestConfigWithTsJest = {
  preset: "ts-jest/presets/js-with-ts",
  testEnvironment: "node",
  testPathIgnorePatterns: ["jest.config.js", "node_modules", "dist"],
  resolver: "jest-ts-webcompat-resolver",
  // setupFiles: ["dotenv/config"],
  verbose: true,
  detectOpenHandles: true,
  collectCoverage: true,
  forceExit: true,
  cache: false,
  // setupFilesAfterEnv: ["<rootDir>/jest/setup.js"],
  // globalTeardown: "<rootDir>/jest/teardown.js",
  roots: ["<rootDir>/src"],
  moduleDirectories: ["node_modules", "src"],
};

export default jestConfig;
