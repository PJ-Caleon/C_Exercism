#include "resistor_color.h"

int color_code(resistor_band_t val) { return val; }

const resistor_band_t *colors(void) {
  static const resistor_band_t val[] = {BLACK, BROWN, RED,    ORANGE, YELLOW,
                                        GREEN, BLUE,  VIOLET, GREY,   WHITE};
  return val;
}
