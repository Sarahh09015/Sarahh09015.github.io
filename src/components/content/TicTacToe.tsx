import React, { useState, useEffect } from 'react';

export const TicTacToe: React.FC = () => {
  // A 9-element array representing the 3x3 game board cell squares
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  
  // Tracks whether the computer is currently processing its turn
  const [isCpuTurn, setIsCpuTurn] = useState<boolean>(false);

  // Evaluates the board squares array against winning line coordinates
  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(cell => cell !== null);

  // CPU Move Logic: Fires automatically when isCpuTurn becomes true
  useEffect(() => {
    if (!isCpuTurn || winner || isDraw) return;

    // Wait 300ms to simulate CPU response thinking
    const timer = setTimeout(() => {
      const emptyIndices: number[] = [];
      board.forEach((cell, idx) => {
        if (cell === null) emptyIndices.push(idx);
      });

      if (emptyIndices.length > 0) {
        // Pick a random available square
        const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        const newBoard = board.slice();
        newBoard[randomIndex] = 'O'; // CPU plays as O
        setBoard(newBoard);
        setIsCpuTurn(false); // Give turn back to user
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [isCpuTurn, board, winner, isDraw]);

  // Human player click callback
  const handleClick = (index: number) => {
    // If the square is occupied, CPU is thinking, or game ended, ignore click
    if (board[index] || winner || isCpuTurn) return;

    const newBoard = board.slice();
    newBoard[index] = 'X'; // Human plays as X
    setBoard(newBoard);

    // Check if there are still empty cells left to hand over to CPU
    const hasEmpty = newBoard.some(cell => cell === null);
    if (hasEmpty && !calculateWinner(newBoard)) {
      setIsCpuTurn(true);
    }
  };

  // Reset the game board
  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsCpuTurn(false);
  };

  return (
    <div className="ttt-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      
      {/* Game status display banner */}
      <div className="ttt-status" style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--accent-color)', fontFamily: 'var(--font-heading)' }}>
        {winner 
          ? (winner === 'X' ? '🎉 You Win!' : '💻 Computer Wins!') 
          : isDraw 
          ? '🤝 Draw Game' 
          : isCpuTurn 
          ? '💻 Computer is thinking...' 
          : '👤 Your Turn (X)'}
      </div>

      {/* 3x3 Grid cell wrapper */}
      <div className="ttt-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', width: '180px', height: '180px' }}>
        {board.map((cell, idx) => (
          <div
            key={idx}
            onClick={() => handleClick(idx)}
            className="ttt-cell bevel-inset"
            style={{ 
              background: 'var(--window-bg)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontFamily: 'var(--font-heading)', 
              fontSize: '1.8rem', 
              fontWeight: '800', 
              cursor: (cell || winner || isCpuTurn) ? 'default' : 'pointer',
              color: cell === 'X' ? 'var(--accent-color)' : '#B56E8F'
            }}
          >
            {cell}
          </div>
        ))}
      </div>

      <button onClick={handleReset} className="bevel-button" style={{ marginTop: '8px' }}>
        Reset Game
      </button>

    </div>
  );
};