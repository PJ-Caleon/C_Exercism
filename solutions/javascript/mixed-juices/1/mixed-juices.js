// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

import { time } from "node:console";

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
const drink = new Map([
  ["Pure Strawberry Joy", 0.5],
  ["Energizer", 1.5],
  ["Green Garden", 1.5],
  ["Tropical Island", 3],
  ["All or Nothing", 5],
  ["Limetime", 2.5],
  ["Vitality", 1.5],
  ["Ruby Glow", 2.5],
  ["Bananas Gone Wild", 1.5],
])

export function timeToMixJuice(name) {
  // Pure Strawberry Joy = 0.5 mins
  // Energizer & Green Garden = 1.5 mins
  // Tropical Island = 3 mins
  // All or nothing = 5 mins
  // Other drinks = 2.5 mins
  return drink.get(name) ?? 2.5;
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  // 6 wedges from small
  // 8 wedges from medium
  // 10 wedges from large
  const cut = new Map([
    ['small', 6],
    ['medium', 8],
    ['large', 10]
  ])

  var cutCount = 0;

  while (wedgesNeeded > 0 && cutCount < limes.length) {
    wedgesNeeded -= cut.get(limes[cutCount]) || 0;
    cutCount++;
  }
  return cutCount;
}
/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {

  while (timeLeft > 0){
    if (timeLeft > drink.get(orders[0] ?? 2.5)){
      timeLeft = timeLeft - drink.get(orders[0] ?? 2.5);
      orders.shift();
    }
    else{
      orders.shift();
      break;
    }
  }
  return orders;
}
