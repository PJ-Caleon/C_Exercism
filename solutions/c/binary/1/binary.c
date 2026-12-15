#include "binary.h"
#include <math.h>
#include <stdio.h>
#include <string.h>

int convert(const char *input) {
  int size = strlen(input);
  int sum = 0;
  int expon = 0;
  for (int i = size - 1; i >= 0; i--) {

    int pos = input[i] - '0';

    if (pos != 0 && pos != 1) {
      return INVALID;
    }

    int val = pos * (pow(2, expon));

    sum = sum + val;
    expon++;
  }
  return sum;
}
