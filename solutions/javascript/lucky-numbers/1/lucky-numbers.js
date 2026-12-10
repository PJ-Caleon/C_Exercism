// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  array1 = String(array1).replace(/,/g, '');
  array2 = String(array2).replace(/,/g, '');

  return Number(array1) + Number(array2);
}
/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  value = String(value);
  var reverseValue = value.split('').reverse().join('');

  return value == reverseValue;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if (input == null || input == undefined || input == ''){
    return 'Required field';
  }
  const num = Number(input);

  if (isNaN(num) || num == 0){
    return 'Must be a number besides 0';
  }
  return '';
}