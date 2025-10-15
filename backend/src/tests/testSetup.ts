/**
 * @summary
 * Global test environment setup
 *
 * @description
 * Configures test environment, mocks, and global test utilities.
 * This file is executed before all tests.
 */

// Set test environment
process.env.NODE_ENV = 'test';

// Mock console methods to reduce noise in test output
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Global test utilities can be added here
export const testUtils = {
  /**
   * @summary
   * Generates a random test ID
   */
  generateTestId: (): number => Math.floor(Math.random() * 1000000),

  /**
   * @summary
   * Creates a test date
   */
  createTestDate: (): Date => new Date('2024-01-01T00:00:00.000Z'),
};
