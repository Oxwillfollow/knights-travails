# knights-travails

This is practice for a graph-based search algorithm.

Built with Javascript and tested with Jest.

## class `ChessSquare`

Properties:

`previous`: the previous square visited prior to this one. Used to track the path that lead to the end square.

`pos`: an array of the [x,y] position

## function `knightMoves`

`knightMoves(startPos, endPos)`: function that takes two arrays as arguments, with x and y values of 0-7: `[x, y], [x, y]` that represent the coordinates on a 8x8 chess board.

The function returns the shortest knight path in an array, from the start position to the end position. I.e: [0,0], [3,3] might return [[0,0], [1,2], [3,3]] as the shortest path.
