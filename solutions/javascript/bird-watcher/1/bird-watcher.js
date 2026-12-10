// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Calculates the total bird count.
 *
 * @param {number[]} birdsPerDay
 * @returns {number} total bird count
 */
export function totalBirdCount(birdsPerDay) {
  var totalBirds = 0;

  for (let i = 0; i < birdsPerDay.length; i++){
    totalBirds = totalBirds + birdsPerDay[i];
  }
  return totalBirds;
}
/**
 * Calculates the total number of birds seen in a specific week.
 *
 * @param {number[]} birdsPerDay
 * @param {number} week
 * @returns {number} birds counted in the given week
 */
export function birdsInWeek(birdsPerDay, week) {
  const DAYS_IN_WEEK = 7;

  var totalBirds = 0;
  var week_start = (week-1) * DAYS_IN_WEEK;

  for (let i=week_start; i < week_start+7; i++){
    totalBirds = totalBirds + birdsPerDay[i];
  }
  return totalBirds;
}
/**
 * Fixes the counting mistake by increasing the bird count
 * by one for every second day.
 *
 * @param {number[]} birdsPerDay
 * @returns {void} should not return anything
 */
export function fixBirdCountLog(birdsPerDay) {
  for (let i = 0; i < birdsPerDay.length; i+=2){
    birdsPerDay[i] = birdsPerDay[i] + 1;
  }

  return birdsPerDay;
}