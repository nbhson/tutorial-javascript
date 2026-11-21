// logger.test.js — test module độc lập
import loggerFunction from './logger/logger.js';
import { TYPE_ERROR } from './logger/const.js';

// Mock console
const originalError = console.error;
console.error = jest.fn();

test('logger uses correct console method', () => {
  loggerFunction('error msg', TYPE_ERROR);
  expect(console.error).toHaveBeenCalledWith('error msg');
});

console.error = originalError;
