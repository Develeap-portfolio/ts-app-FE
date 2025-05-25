module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/__mocks__/styleMock.js"
  },
  transform: {
    "^.+\\.tsx?$": "ts-jest"
  },
  testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.(jsx?|tsx?)$",
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  // CI optimization settings
  maxWorkers: '50%', // Limit CPU usage in CI environments
  bail: process.env.CI ? 1 : 0, // Stop after first failure in CI
  ci: true,
  // Coverage settings
  collectCoverage: process.env.CI === 'true',
  coverageReporters: ['json', 'lcov', 'text', 'clover'],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  },
  // Setup files
  setupFiles: ["<rootDir>/src/setupTests.ts"]
};
