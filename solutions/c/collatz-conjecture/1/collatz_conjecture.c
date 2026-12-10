#include "collatz_conjecture.h"

// Can every number find its way to 1?
// If number is even, divide by 2
// if odd, multiply by 3 and add 1
// Continue steps indefinitely
// if number is 12, it will take 9 steps to reach 1
//
// Given positive integer, return number of steps it takes to reach one

int steps(int start) {
  int count = 0;

  if (start < 1) {
    return ERROR_VALUE;
  }

  while (start != 1) {
    // is even
    if (start % 2 == 0) {
      start = start / 2;
    }
    // is odd
    else {
      start = (start * 3) + 1;
    }
    count++;
  }
  return count;
}
