import { useState } from 'react';
import { initializeGame } from './logic/gameLogic'; // Import your logic
import './App.css';

function App() {
  // 1. Initialize the state with a 10x10 board and 15 mines
  const [board, setBoard] = useState(() => initializeGame(10, 10, 15));
  
  const handleLeftClick = (r, c) => {
    // create a deep copy
    const newBoard = [...board].map(row => [...row])
    const cell = newBoard[r][c] // get the cell
    
    if (cell.isFlagged || cell.isRevealed) {
      return
    }
    
    if (cell.isMine) {
      newBoard.forEach(row => row.forEach(tile => {
        if (tile.isMine) tile.isRevealed = true
      }))
      setBoard(newBoard)
      return
    }
    
    cell.isRevealed = true
    setBoard(newBoard)
  }

  return (
    <div className="App">
      <h1>Minesweeper</h1>
      
      {/* 2. This is the container that uses the CSS Grid */}
      <div className="board-container" style={{ '--num-cols': board[0].length }}>
        {board.map((row, rIdx) => 
          row.map((cell, cIdx) => (
            <div 
              key={`${rIdx}-${cIdx}`} 
              className={`cell ${cell.isRevealed ? 'revealed' : 'hidden'}`}
              onClick={() => handleLeftClick(rIdx, cIdx)}
            >
              {/* 3. Logic to show content only if revealed */}
              {cell.isRevealed ? (cell.isMine ? "💣" : cell.neighborCount) : ""}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;