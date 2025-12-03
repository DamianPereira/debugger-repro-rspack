import { expect, test } from '@jest/globals';
import { thisCanNotBeDebugged } from './foo';

const thisCanBeDebugged = 3;

test('variables have the right value', () => {
  expect(thisCanNotBeDebugged).toBe(5)
  expect(thisCanBeDebugged).toBe(3)
})
