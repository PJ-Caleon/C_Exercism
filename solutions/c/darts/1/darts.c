#include "darts.h"

// if dart lands outside target, 0 points
// if dart lands at outer circle, 1 point
// if dart lands in middle circle, earn 5 points
// if dart lands in inner circle, earn 10 points
// Outer circle has radius of 10 units
// Middle radius of 5 units
// inner has radius of 1
// Circle center is at 0,0
// Given x,y. Calculate the score the dart lands on the board

uint8_t score(coordinate_t pos) {
  // x^2 + y^2 = r^2
  // Solve for r
  float r_squared = (pos.x * pos.x) + (pos.y * pos.y);

  // Inner
  if (r_squared <= 1) {
    return 10;
  }
  // Middle
  if (r_squared <= 25) {
    return 5;
  }
  // Out
  if (r_squared <= 100) {
    return 1;
  }
  return 0;
}
