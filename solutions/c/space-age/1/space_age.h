#ifndef SPACE_AGE_H
#define SPACE_AGE_H

#include <stdint.h>

typedef enum planet {
  MERCURY,
  VENUS,
  EARTH,
  MARS,
  JUPITER,
  SATURN,
  URANUS,
  NEPTUNE,
} planet_t;

static const float planet_value[] = {
    [MERCURY] = 0.2408467f, [VENUS] = 0.61519726f,  [EARTH] = 1.0f,
    [MARS] = 1.8808158f,    [JUPITER] = 11.862615f, [SATURN] = 29.447498f,
    [URANUS] = 84.016846f,  [NEPTUNE] = 164.79132f};

double year_to_second(float year);
float age(planet_t planet, int64_t seconds);

#endif
