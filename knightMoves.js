class ChessSquare {
  previous = null;
  pos = [];
  constructor(previous, pos) {
    this.previous = previous;
    this.pos = pos;
  }
}

const knightMoves = function (startPos, endPos) {
  // check if input arguments are valid arrays: [0-7, 0-7]
  if (!isValidPos(startPos) || !isValidPos(endPos)) {
    throw Error(
      "Invalid input! Valid input should be in following format: [0-7, 0-7], [0-7, 0-7]",
    );
  }

  // if already on the desired position, don't move
  if (startPos[0] === endPos[0] && startPos[1] === endPos[1]) return [startPos];

  // breadth-first approach
  let q = [];
  let visited = [];

  let startingSquare = new ChessSquare(null, startPos);
  q.push(startingSquare);

  while (q.length > 0) {
    visited.push(q[0].pos);
    let validMoves = getValidUnvisitedMoves(q.shift(), visited);

    let finalSquare = validMoves.find(
      (square) => square.pos[0] === endPos[0] && square.pos[1] === endPos[1],
    );

    if (finalSquare) {
      let currentSquare = finalSquare;
      let result = [currentSquare.pos];

      while (currentSquare.previous !== null) {
        currentSquare = currentSquare.previous;
        result.push(currentSquare.pos);
      }

      return result.reverse();
    }

    q = q.concat(validMoves);
  }
};

function isValidPos(pos) {
  if (pos.length !== 2 || pos[0] < 0 || pos[0] > 7 || pos[1] < 0 || pos[1] > 7)
    return false;

  return true;
}

function getValidUnvisitedMoves(square, visited = []) {
  let moves = [];

  const pos = square.pos;

  // 2 up, 1 right
  moves.push([pos[0] + 1, pos[1] + 2]);
  // 2 up, 1 left
  moves.push([pos[0] - 1, pos[1] + 2]);

  // 1 up, 2 right
  moves.push([pos[0] + 2, pos[1] + 1]);
  // 1 up, 2 left
  moves.push([pos[0] - 2, pos[1] + 1]);

  // 2 down, 1 right
  moves.push([pos[0] + 1, pos[1] - 2]);
  // 2 down, 1 left
  moves.push([pos[0] - 1, pos[1] - 2]);

  // 1 down, 2 right
  moves.push([pos[0] + 2, pos[1] - 1]);
  // 1 down, 2 left
  moves.push([pos[0] - 2, pos[1] - 1]);

  moves = moves
    .filter((move) => isValidPos(move))
    .filter(
      (move) =>
        !visited.some(
          (visitedMove) =>
            visitedMove[0] === move[0] && visitedMove[1] === move[1],
        ),
    )
    .map((move) => new ChessSquare(square, move));

  return moves;
}

export { knightMoves };
