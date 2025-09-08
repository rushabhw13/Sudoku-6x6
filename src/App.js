import React, { useState } from "react";
import "./App.css";

function App() {
  // A valid solved 6x6 Sudoku board
  const solution = [
    [1, 2, 3, 4, 5, 6],
    [4, 5, 6, 1, 2, 3],
    [2, 3, 1, 5, 6, 4],
    [5, 6, 4, 2, 3, 1],
    [3, 1, 2, 6, 4, 5],
    [6, 4, 5, 3, 1, 2],
  ];

  // A puzzle with some numbers removed (0 = empty)
  const puzzle = [
    [1, 0, 0, 4, 0, 6],
    [0, 5, 0, 0, 2, 0],
    [0, 0, 1, 0, 6, 0],
    [0, 6, 0, 2, 0, 0],
    [3, 0, 2, 0, 4, 0],
    [6, 0, 0, 3, 0, 2],
  ];

  const [board, setBoard] = useState(puzzle);

  const handleChange = (row, col, value) => {
    if (puzzle[row][col] !== 0) return; // don't allow editing pre-filled cells

    if (value === "" || (/^[1-6]$/.test(value) && value.length === 1)) {
      const newBoard = board.map((r, i) =>
        r.map((cell, j) => (i === row && j === col ? (value === "" ? 0 : Number(value)) : cell))
      );
      setBoard(newBoard);
    }
  };

  return (
    <div className="App">
      <h1>6×6 Sudoku</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 50px)",
          gap: "2px",
          margin: "20px auto",
          width: "max-content",
        }}
      >
        {board.map((row, i) =>
          row.map((cell, j) => {
            const isPrefilled = puzzle[i][j] !== 0;
            const isCorrect = cell === 0 || cell === solution[i][j];
            return (
              <input
                key={`${i}-${j}`}
                type="text"
                value={cell === 0 ? "" : cell}
                onChange={(e) => handleChange(i, j, e.target.value)}
                style={{
                  width: "50px",
                  height: "50px",
                  textAlign: "center",
                  fontSize: "20px",
                  border: "1px solid black",
                  backgroundColor: isPrefilled
                    ? "#ddd" // grey for pre-filled
                    : isCorrect
                    ? "white"
                    : "#ffb3b3", // red tint for wrong entry
                }}
                disabled={isPrefilled}
                maxLength="1"
              />
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;
