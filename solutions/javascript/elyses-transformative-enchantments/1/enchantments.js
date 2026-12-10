// @ts-check

/**
 * Double every card in the deck.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with every card doubled
 */
export function seeingDouble(deck) {
  const doubled = deck.map((card) => card * 2);
  return doubled;
}

/**
 *  Creates triplicates of every 3 found in the deck.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with triplicate 3s
 */
export function threeOfEachThree(deck) {
  let maxDeckSize = deck.length;

  for (let i = 0; i < maxDeckSize; i++) {
    if (deck[i] === 3) {
      maxDeckSize += 2;
      deck.splice(i, 0, 3, 3);
      i += 2;
    }
  }
  return deck;
}

/**
 * Extracts the middle two cards from a deck.
 * Assumes a deck is always 10 cards.
 *
 * @param {number[]} deck of 10 cards
 *
 * @returns {number[]} deck with only two middle cards
 */
export function middleTwo(deck) {
  let deckSize = deck.length;
  while (deckSize !== 2) {
    deck.splice(0, 1);
    deck.splice(-1, 1);
    deckSize = deck.length;
  }
  return deck;
}

/**
 * Moves the outside two cards to the middle.
 *
 * @param {number[]} deck with even number of cards
 *
 * @returns {number[]} transformed deck
 */

export function sandwichTrick(deck) {
  const firstCard = deck.splice(0, 1);
  const lastCard = deck.splice(deck.length - 1, 1);

  const newSize = deck.length;
  deck.splice(newSize / 2, 0, parseInt(lastCard[0]), parseInt(firstCard[0]));

  return deck;
}
/**
 * Removes every card from the deck except 2s.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with only 2s
 */
export function twoIsSpecial(deck) {
  return deck.filter((card) => card - 2 === 0);
}

/**
 * Returns a perfectly order deck from lowest to highest.
 *
 * @param {number[]} deck shuffled deck
 *
 * @returns {number[]} ordered deck
 */
export function perfectlyOrdered(deck) {
  deck.sort((a, b) => a - b);
  return deck;
}

/**
 * Reorders the deck so that the top card ends up at the bottom.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} reordered deck
 */
export function reorder(deck) {
  return deck.reverse();
}
