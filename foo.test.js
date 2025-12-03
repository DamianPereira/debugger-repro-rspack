const { expect, test } = require('@jest/globals');
const { thisCanNotBeDebugged } = require('./foo');

const thisCanBeDebugged = 3;

test('variables have the right value', () => {
  expect(thisCanNotBeDebugged).toBe(5)
  expect(thisCanBeDebugged).toBe(3)
})
