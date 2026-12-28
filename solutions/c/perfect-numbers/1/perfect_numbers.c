#include "perfect_numbers.h"
#include <stdio.h>

/* Get the factor and sum them
 * If its the same, its perfect
 * If the sum is greater, its abundant
 * if the sum is lesser, its deficient
 * */

kind classify_number(int n) {
  if (n <= 0) {
    return -1;
  }

  int sum = 0;
  int factor = n - 1;

  while (factor != 0) {
    if (n % factor == 0) {
      sum = sum + factor;
    }
    factor--;
  }

  if (n == sum) {
    return 1;
  }
  if (n < sum) {
    return 2;
  }
  if (n > sum) {
    return 3;
  }
  return -1;
}
