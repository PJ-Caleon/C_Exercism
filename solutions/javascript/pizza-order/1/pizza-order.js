/// <reference path="./global.d.ts" />
//
// @ts-check

const pizzas = {
  "Margherita": 7,
  "Caprese": 9,
  "Formaggio": 10
};

/**
 * Determine the price of the pizza given the pizza and optional extras
 *
 * @param {Pizza} pizza name of the pizza to be made
 * @param {Extra[]} extras list of extras
 *
 * @returns {number} the price of the pizza
 */
function extraPrice(extra) {
  switch (extra) {
    case 'ExtraSauce': return 1;
    case 'ExtraToppings': return 2;
  }
}

export function pizzaPrice(pizza, ...extras) {
  let pizza_price = pizzas[pizza];
  let extra_price = 0;

  // Compute extraPrice
  for (let i = 0; i < extras.length; i++) {
    extra_price = extra_price + extraPrice(extras[i]);
  }
  return pizza_price + extra_price;
}

/**
 * Calculate the price of the total order, given individual orders
 *
 * (HINT: For this exercise, you can take a look at the supplied "global.d.ts" file
 * for a more info about the type definitions used)
 *
 * @param {PizzaOrder[]} pizzaOrders a list of pizza orders
 * @returns {number} the price of the total order
 */

export function orderPrice(pizzaOrders) {
  let total = 0;
  for (let i = 0; i < pizzaOrders.length; i++) {
    const order = pizzaOrders[i];
    const name = order.pizza;
    const extras = order.extras || [];

    total += pizzaPrice(name, ...extras);
  }
  return total;
}