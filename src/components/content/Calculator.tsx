import React, { useState } from 'react';

export const Calculator: React.FC = () => {
  // Screen and equation history states
  const [display, setDisplay] = useState<string>('0');
  const [equation, setEquation] = useState<string>('');
  const [resetOnNext, setResetOnNext] = useState<boolean>(false);

  // Triggered when a numeric button is pressed
  const handleNum = (num: string) => {
    if (display === '0' || resetOnNext) {
      setDisplay(num);
      setResetOnNext(false);
    } else {
      setDisplay(display + num);
    }
    setEquation(equation + num);
  };

  // Triggered when an operator button is pressed (+, -, *, /)
  const handleOp = (op: string) => {
    setEquation(equation + ' ' + op + ' ');
    setResetOnNext(true);
  };

  // Reset calculator memory
  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setResetOnNext(false);
  };

  // Compute calculations step-by-step
  const handleEqual = () => {
    try {
      const parts = equation.trim().split(' ');
      if (parts.length < 3) return;

      let result = parseFloat(parts[0]);
      for (let i = 1; i < parts.length; i += 2) {
        const op = parts[i];
        const val = parseFloat(parts[i + 1]);
        if (isNaN(val)) break;

        if (op === '+') result += val;
        else if (op === '-') result -= val;
        else if (op === '*') result *= val;
        else if (op === '/') result = val !== 0 ? result / val : 0;
      }

      setDisplay(result.toString());
      setEquation(result.toString());
      setResetOnNext(true);
    } catch {
      setDisplay('Error');
      setEquation('');
      setResetOnNext(true);
    }
  };

  return (
    <div className="calc-container" style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '240px', margin: '0 auto' }}>
      
      {/* Screen Monitor Readout */}
      <div className="calc-display bevel-inset" style={{ width: '100%', background: '#FAF0E6', color: '#1C100A', padding: '8px', textAlign: 'right', fontFamily: 'var(--font-code)', fontSize: '1.3rem', fontWeight: 'bold', border: '2px solid var(--border-color)', overflow: 'hidden' }}>
        {display}
      </div>

      {/* Button Matrix Keyboard Grid */}
      <div className="calc-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
        <button onClick={handleClear} className="calc-btn bevel-button" style={{ background: '#DF7E4B', color: '#FFF' }}>C</button>
        <button onClick={() => handleOp('/')} className="calc-btn bevel-button">/</button>
        <button onClick={() => handleOp('*')} className="calc-btn bevel-button">*</button>
        <button onClick={() => handleOp('-')} className="calc-btn bevel-button">-</button>

        <button onClick={() => handleNum('7')} className="calc-btn bevel-button">7</button>
        <button onClick={() => handleNum('8')} className="calc-btn bevel-button">8</button>
        <button onClick={() => handleNum('9')} className="calc-btn bevel-button">9</button>
        <button onClick={() => handleOp('+')} className="calc-btn bevel-button">+</button>

        <button onClick={() => handleNum('4')} className="calc-btn bevel-button">4</button>
        <button onClick={() => handleNum('5')} className="calc-btn bevel-button">5</button>
        <button onClick={() => handleNum('6')} className="calc-btn bevel-button">6</button>
        <button onClick={handleEqual} className="calc-btn bevel-button" style={{ gridRow: 'span 2', height: '100%', background: 'var(--accent-color)', color: '#FFF' }}>=</button>

        <button onClick={() => handleNum('1')} className="calc-btn bevel-button">1</button>
        <button onClick={() => handleNum('2')} className="calc-btn bevel-button">2</button>
        <button onClick={() => handleNum('3')} className="calc-btn bevel-button">3</button>

        <button onClick={() => handleNum('0')} className="calc-btn bevel-button" style={{ gridColumn: 'span 2' }}>0</button>
        <button onClick={() => handleNum('.')} className="calc-btn bevel-button">.</button>
      </div>

    </div>
  );
};