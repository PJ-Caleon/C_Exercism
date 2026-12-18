#include "dnd_character.h"
#include <math.h>
#include <stdint.h>
#include <stdio.h>

/*
 * Roll 4 random numbers between 1 to 6
 * Discard the smallest number
 * Add the remaining three numbers
 * */

int modifier(int score) {
  float res = score - 10;
  res = res / 2;

  res = floorf(res);

  return (int)res;
}

int ability(void) {

  // Valid range in between 3 to 18
  static uint32_t seed = 1;
  uint32_t out = 0;

  for (int i = 0; i < 32; i++) {
    uint32_t new_bit = (seed & 1u) ^ ((seed >> 1) & 1u);
    seed = (seed >> 1) | (new_bit << 31);
    uint32_t bit = seed & 1u;
    out |= bit << i;
  }

  return (int)(3 + (out % 16u));
}

dnd_character_t make_dnd_character(void) {
  dnd_character_t character = {0};
  character.strength = ability();
  character.dexterity = ability();
  character.constitution = ability();
  character.intelligence = ability();
  character.wisdom = ability();
  character.charisma = ability();
  character.hitpoints = modifier(character.constitution) + 10;

  return character;
}
