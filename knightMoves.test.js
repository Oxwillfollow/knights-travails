import { knightMoves } from "./knightMoves";

test("1 move away", () => {
  expect(knightMoves([0, 0], [1, 2])).toEqual([
    [0, 0],
    [1, 2],
  ]);
});
