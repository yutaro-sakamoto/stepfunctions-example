module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/test'],
  testMatch: ['**/*.test.ts'],
  // TestState API を実際に呼ぶテストは AWS 認証情報が必要なので、`npm run test:teststate` で別途実行する
  testPathIgnorePatterns: ['/node_modules/', '\\.teststate\\.test\\.ts$'],
  transform: {
    '^.+\\.tsx?$': ['@swc/jest'],
  },
  setupFilesAfterEnv: ['aws-cdk-lib/testhelpers/jest-autoclean'],
  collectCoverageFrom: ['lib/**/*.ts', 'bin/**/*.ts'],
  coverageReporters: ['text', 'lcov'],
};
