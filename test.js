const uniq = require('uniq');

const result = uniq([1, 2, 2, 3, 3, 3]);
const expected = [1, 2, 3];

const passed = JSON.stringify(result) === JSON.stringify(expected);

if (passed) {
  console.log('✓ Test passed: uniq works correctly');
  process.exit(0);
} else {
  console.error('✗ Test failed');
  console.error('Expected:', expected);
  console.error('Got:', result);
  process.exit(1);
}