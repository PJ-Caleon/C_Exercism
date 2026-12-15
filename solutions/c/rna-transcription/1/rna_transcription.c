#include "rna_transcription.h"

#include <stdio.h>
#include <stdlib.h>

char *to_rna(const char *dna) {
  int size = strlen(dna);

  char *out = malloc(size + 1);

  for (int i = 0; i < size; i++) {
    if (dna[i] == 'G') {
      out[i] = 'C';
    }
    if (dna[i] == 'C') {
      out[i] = 'G';
    }
    if (dna[i] == 'T') {
      out[i] = 'A';
    }
    if (dna[i] == 'A') {
      out[i] = 'U';
    }
  }

  out[size] = '\0';
  printf("Test: %s\n", out);
  return out;
}
