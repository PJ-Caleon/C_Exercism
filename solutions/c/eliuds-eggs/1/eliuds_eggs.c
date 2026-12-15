#include "eliuds_eggs.h"

// Convert decimal to binary
// Count how many '1'

int egg_count(int pos) {
  int count = 0;
  while (pos != 0) {
    if (pos % 2 == 1) {
      count++;
    }
    pos = pos / 2;
  }
  return count;
}
