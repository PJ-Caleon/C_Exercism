#include "pangram.h"

// Pangram uses every letter of the alphabet once
// Not case sensitive, so A and a is the same
// For this exercise, it is a pangram if it contains each of the 26 letters

bool is_pangram(const char *sentence) {
  if (sentence == NULL) {
    return false;
  }

  char arr[] = "abcdefghijklmnopqrstuvwxyz";
  size_t len = 26;

  for (size_t k = 0; sentence[k] != '\0'; k++) {
    char target = tolower((unsigned char)sentence[k]);

    for (size_t i = 0; i < len; i++) {
      if (arr[i] == target) {
        for (size_t j = i; j + 1 < len; j++)
          arr[j] = arr[j + 1];

        len--;
        break;
      }
    }
  }

  return len == 0;
}
