#include "queen_attack.h"
#include <stdlib.h>

/*
 * Given the position of two queens
 * Tel if they are in position to attack each other
 * Chessboard is 8 by 8 array
 * if W.Queen at c5 and b.Queen at f2. They can attack each other
 *
 * To limit the search by greed, take the position of queen1 and queen2
 * Check if they are horizontal or vertical or diagonally aligned
 *
 * For diagonal, x +- 1, y +- 1, then check position of other queen if it hits
 *
 *  for simplicity, the queen with the lower column will always be the one to
 * adjust going to right so that the diagonal will always go left to right
 *
 * if row1 < row2, then diagonal bottom to top, left to right
 * if row1 > row2, then diagonal top to bottom, left to right
 * */

attack_status_t can_attack(position_t queen_1, position_t queen_2) {
  // Invalid checks
  if ((queen_1.row == queen_2.row) && (queen_1.column == queen_2.column)) {
    return INVALID_POSITION;
  }
  if ((queen_1.row | queen_1.column | queen_2.row | queen_2.column) & ~7) {
    return INVALID_POSITION;
  }

  // horizontal check
  if (queen_1.row == queen_2.row) {
    return CAN_ATTACK;
  }
  // vertical check
  if (queen_1.column == queen_2.column) {
    return CAN_ATTACK;
  }

  // Diagonal check
  if (abs((queen_1.row - queen_2.row)) ==
      abs((queen_1.column - queen_2.column))) {
    return CAN_ATTACK;
  }
  return CAN_NOT_ATTACK;
}
