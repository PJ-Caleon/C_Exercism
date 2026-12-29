#include "resistor_color_trio.h"
#include <inttypes.h>
#include <stdio.h>

/*
 * Use the resistor duo code to get the first two colors
 * Third color tells how many zeros to be added to the main value
 * */

resistor_value_t color_code(resistor_band_t colors[]) {
  resistor_value_t band;

  band.value = colors[0] * 10 + colors[1];
  uint64_t raw = band.value;

  for (uint16_t i = 0; i < colors[2]; i++) {
    raw = raw * 10;
  }

  if (raw >= 1000000000 && raw % 1000000000 == 0) {
    band.value = raw / 1000000000;
    band.unit = GIGAOHMS;
  } else if (raw >= 1000000 && raw % 1000000 == 0) {
    band.value = raw / 1000000;
    band.unit = MEGAOHMS;
  } else if (raw >= 1000 && raw % 1000 == 0) {
    band.value = raw / 1000;
    band.unit = KILOOHMS;
  } else {
    band.value = raw;
    band.unit = OHMS;
  }

  printf("PROCESS: %d\n", band.value);
  return band;
}

// BLACK = 10^0
// BROWN = 10^1
// RED = 10^2
// ORANGE = 10^3 = KILOOHMS
// YELLOW = 10^4
// ...
// BLUE = 10^6 = MEGAOHMS
// WHITE = 10^9 = GIGAOHMS
