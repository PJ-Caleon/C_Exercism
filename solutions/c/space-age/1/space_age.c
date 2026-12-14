#include "space_age.h"

// Earth = 1year = 365.25 Days or 31,557,600 seconds
// Mercury = 0.2408467 year

double year_to_second(float year) { return 60 * 60 * 24 * 365.25 * year; }

float age(planet_t planet, int64_t seconds) {
  if (planet < MERCURY || planet > NEPTUNE) {
    return -1;
  }
  return seconds / year_to_second(planet_value[planet]);
}
