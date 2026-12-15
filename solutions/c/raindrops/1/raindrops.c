#include "raindrops.h"
#include <stdio.h>
#include <string.h>

// 3 -> Pling
// 5 -> Plang
// 7 -> Plong

void convert(char result[], int drops) {
  int valid = 0;
  if (drops % 3 == 0) {
    strcat(result, "Pling");
    valid = 1;
  }

  if (drops % 5 == 0) {
    strcat(result, "Plang");
    valid = 1;
  }

  if (drops % 7 == 0) {
    strcat(result, "Plong");
    valid = 1;
  }

  if (valid != 1) {
    char str[20];
    sprintf(str, "%d", drops);
    strcat(result, str);
  }
}
