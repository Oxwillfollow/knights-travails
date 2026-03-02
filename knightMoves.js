const knightMoves = function (pos1, pos2) {
  // check if input arguments are valid arrays: [0-7, 0-7]
  if (!isValidPos(pos1) || !isValidPos(pos2)) {
    throw Error(
      "Invalid input! Valid input should be in following format: [0-7, 0-7], [0-7, 0-7]",
    );
  }

  // breadth-first approach
  let q = [];
  let visited = [];

  // iterate through all possible coordinates, add them to queue. repeat with them until the goal coordinate is reached
  q = getValidUnvisitedMoves(pos1);

  while (q.length > 0) {
    if (q[0] == pos2)
      // add the first coordinate to visited, dequeue it and add its valid (and unvisited) moves to the end of the queue
      visited.push(q[0]);
    let validMoves = getValidUnvisitedMoves(q.shift(), visited);
    q = q.concat(q, validMoves);
  }
};

function isValidPos(pos) {
  if (pos.length !== 2 || pos[0] < 0 || pos[0] > 7 || pos[1] < 0 || pos[1] > 7)
    return false;

  return true;
}

function getValidUnvisitedMoves(pos, visited = []) {
  let moves = [];

  // 2 up, 1 right
  moves.push(pos[0] + 1, pos[1] + 2);
  // 2 up, 1 left
  moves.push(pos[0] - 1, pos[1] + 2);

  // 1 up, 2 right
  moves.push(pos[0] + 2, pos[1] + 1);
  // 1 up, 2 left
  moves.push(pos[0] - 2, pos[1] + 1);

  // 2 down, 1 right
  moves.push(pos[0] + 1, pos[1] - 2);
  // 2 down, 1 left
  moves.push(pos[0] - 1, pos[1] - 2);

  // 1 down, 2 right
  moves.push(pos[0] + 2, pos[1] - 1);
  // 1 down, 2 left
  moves.push(pos[0] - 2, pos[1] - 1);

  moves = moves
    .filter((pos) => isValidPos(pos))
    .filter((pos) => !visited.includes(pos));
}

export { knightMoves };
