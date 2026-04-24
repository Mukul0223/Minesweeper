const createBoard = (row, col) => {
  return Array.from({ length: row }, (_, r) => Array.from({ length: col }, (_, c) => ({
    x: r,
    y: c,
    isMine: false,
    isRevealed: false,
    isFlagged: false,
    neighborCount: 0
  })))
}

const insertMines = (board, mineCount) => {
  const rows = board.length
  const cols = board[0].length
  let count = 0
  while (count < mineCount) {
    let r = Math.floor(Math.random() * rows)
    let c = Math.floor(Math.random() * cols)
    if (!board[r][c].isMine) {
      board[r][c].isMine = true
      count++
    }
  }
  return board
}

const calculateNeighbors = (board) => {
  const rows = board.length
  const cols = board[0].length
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!board[r][c].isMine) {
        for (let i = -1; i < 2; i++) {
          for (let j = -1; j < 2; j++) {
            let nr = r + i
            let nc = c + j
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
              if (board[nr][nc].isMine) {
                board[r][c].neighborCount++
              }
            }
          }
        }
      }
    }
  }
}

export const initializeGame = (rows, cols, mines) => {
  let board = createBoard(rows, cols)
  board = insertMines(board, mines)
  calculateNeighbors(board)
  return board
}