#include "resistor_color_duo.h"

// First 2 bands is interpretted as a single number
// If brown(1) then green(5). The value is 15
// Take color names as input, output 2 digit number

uint16_t color_code(resistor_band_t *colors) {

  return colors[0] * 10 + colors[1];
}
