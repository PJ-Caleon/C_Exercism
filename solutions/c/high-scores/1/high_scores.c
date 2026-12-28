#include "high_scores.h"
#include <stdio.h>

/// Return the latest score.
int32_t latest(const int32_t *scores, size_t scores_len) {
  return scores[scores_len - 1];
}

/// Return the highest score.
int32_t personal_best(const int32_t *scores, size_t scores_len) {
  int32_t high = 0;

  for (size_t i = 0; i < scores_len; i++) {
    if (scores[i] > high) {
      high = scores[i];
    }
  }
  return high;
}

/// Write the highest scores to `output` (in non-ascending order).
/// Return the number of scores written.
// It can be max 3 but it can be lower
// It returns highest to lowest
// Returns len of output
// scores can be the same
size_t personal_top_three(const int32_t *scores, size_t scores_len,
                          int32_t *output) {
  size_t len = 0;

  for (size_t i = 0; i < scores_len; i++) {
    size_t pos = 0;

    while (pos < len && output[pos] >= scores[i])
      pos++;

    if (pos == 3)
      continue;

    for (size_t j = (len < 3 ? len : 2); j > pos; j--)
      output[j] = output[j - 1];

    output[pos] = scores[i];

    if (len < 3)
      len++;
  }

  return len;
}
