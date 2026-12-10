/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */
// @ts-check
/**
 * @param {number} minutes
 * @returns {string} 
 */
export function cookingStatus(minutes) {
  let ans;
  if (minutes <= 0) {
    ans = 'Lasagna is done.';
  }
  else if (minutes > 0) {
    ans = 'Not done, please wait.';
  }
  else {
    ans = 'You forgot to set the timer.';
  }
  return ans;
}

/**
 * @param {string[]} layers
 * @param {number} minutesPerLayer
 * @returns {number}
*/
export function preparationTime(layers, minutesPerLayer) {
  if (minutesPerLayer == null) {
    minutesPerLayer = 2;
  }

  let numLayers = layers.length;
  return numLayers * minutesPerLayer;
}

/**
 * @param {string[]} layers
 * @returns {object}
 */
export function quantities(layers) {
  let noodleCount = 0;
  let sauceCount = 0;

  for (let i = 0; i < layers.length; i++) {
    if (layers[i] == 'noodles') {
      noodleCount += 50;
    }
    else if (layers[i] == 'sauce') {
      sauceCount += 0.2;
    }
  }
  return { noodles: noodleCount, sauce: sauceCount };
}

/**
 * @param{string[]} friendsList
 * @param {string[]} myList
 */
export function addSecretIngredient(friendsList, myList) {
  // get last item from friendsList
  const item = friendsList[friendsList.length - 1];
  myList.push(item);

  console.log(myList);
}

/**
 * @type {Record<string, number>}
 * @param {number} numberOfPortions
 * @returns {object}
 */

export function scaleRecipe(recipe, numberOfPortions) {
  // Each recipe holds for 2 portions   
  let scale = numberOfPortions / 2;
  let adjustedRecipe = new Object();

  // mutate object  
  for (const key in recipe) {
    adjustedRecipe[key] = recipe[key] * scale;
  }
  return adjustedRecipe;
}
