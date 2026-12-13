#ifndef DARTS_H
#define DARTS_H

#include <stdint.h>
#include <stdio.h>
// coordinate_t landing_position = { -9.0F, 9.0F };
// uint8_t actual = score(landing_position);

typedef struct {
  float x;
  float y;
} coordinate_t;

uint8_t score(coordinate_t pos);

#endif
