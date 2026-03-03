import { knightMoves } from "./knightMoves";

test("invalid inputs", () => {
  expect(() => {
    knightMoves("hello", 2);
  }).toThrow();

  expect(() => {
    knightMoves([0, 1], [2, -1]);
  }).toThrow();
});

test("0 moves away", () => {
  expect(knightMoves([0, 0], [0, 0])).toEqual([[0, 0]]);
});

test("1 move away", () => {
  expect(knightMoves([0, 0], [1, 2])).toEqual([
    [0, 0],
    [1, 2],
  ]);
});

test("2 moves away", () => {
  const result = knightMoves([0, 0], [3, 3]);

  const path1 = [
    [0, 0],
    [1, 2],
    [3, 3],
  ];
  const path2 = [
    [0, 0],
    [2, 1],
    [3, 3],
  ];

  expect([path1, path2]).toContainEqual(result);
});

// note - not all possible paths are tested, add them if needed
test("3 moves away", () => {
  const result = knightMoves([3, 3], [4, 3]);

  const path1 = [
    [3, 3],
    [4, 5],
    [6, 4],
    [4, 3],
  ];
  const path2 = [
    [3, 3],
    [1, 2],
    [2, 4],
    [4, 3],
  ];
  const path3 = [
    [3, 3],
    [4, 1],
    [2, 2],
    [4, 3],
  ];
  const path4 = [
    [3, 3],
    [4, 5],
    [2, 4],
    [4, 3],
  ];

  expect([path1, path2, path3, path4]).toContainEqual(result);
});

// note - not all possible paths are tested, add them if needed
test("6 moves away", () => {
  const result = knightMoves([0, 0], [7, 7]);

  const path1 = [
    [0, 0],
    [2, 1],
    [4, 2],
    [6, 3],
    [7, 5],
    [5, 6],
    [7, 7],
  ];
  const path2 = [
    [0, 0],
    [2, 1],
    [4, 2],
    [6, 3],
    [4, 4],
    [6, 5],
    [7, 7],
  ];

  const path3 = [
    [0, 0],
    [1, 2],
    [2, 4],
    [3, 6],
    [5, 7],
    [6, 5],
    [7, 7],
  ];

  expect([path1, path2, path3]).toContainEqual(result);
});
