#include "hamming.h"

int compute(const char *lhs, const char *rhs) {
  int size_left = strlen(lhs);
  int size_right = strlen(rhs);

  if (size_left != size_right) {
    return -1;
  }

  int count = 0;

  for (int i = 0; i < size_left; i++) {
    if (lhs[i] != rhs[i]) {
      count++;
    }
  }
  return count;
}
