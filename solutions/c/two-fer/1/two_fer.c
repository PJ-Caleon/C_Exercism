#include "two_fer.h"
#include <stdio.h>

void two_fer(char *buffer, const char *name) {
  const char *target = (name != NULL && name[0] != '\0') ? name : "you";
  snprintf(buffer, 100, "One for %s, one for me.", target);
}
