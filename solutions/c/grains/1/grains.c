#include "grains.h"

// index = 1 ... 64
// sq1 = 1 grain
// sq2 = 2 grain
// sq3 = 4 grain
// sq4 = 8 grain

uint64_t square(uint8_t index) {
  // Outside range
  if (index > 64) {
    return 0;
  }
  if (index < 1) {
    return 0;
  }

  if (index == 1) {
    return 1;
  }
  if (index == 2) {
    return 2;
  }

  uint64_t ans = 2 * (square(index - 1));
  return ans;
}

uint64_t total(void) {
  uint64_t sum = 0;
  for (uint8_t i = 1; i < 65; i++) {
    sum = sum + square(i);
  }
  return sum;
}
