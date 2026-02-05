import React, { useState } from 'react';

interface StepCounterProps {
  initialValue?: number;
  step?: number;
}

const StepCounter: React.FC<StepCounterProps> = ({
  initialValue = 0,
  step = 1,
}) => {
  const [count, setCount] = useState<number>(initialValue);
  const [history, setHistory] = useState<number[]>([initialValue]);
  const [operationCount, setOperationCount] = useState<number>(0);

  const increment = () => {
    const newCount = count + step;
    setCount(newCount);
    setHistory(prev => [...prev, newCount]);
    setOperationCount(prev => prev + 1);
  };

  const decrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory(prev => [...prev, newCount]);
    setOperationCount(prev => prev + 1);
  };

  const reset = () => {
    setCount(initialValue);
    setHistory([initialValue]);
    setOperationCount(0);
  };

  const lastFive = history.slice(-5);

  return (
    <div style={{
      border: '2px solid #ccc',
      borderRadius: '10px',
      padding: '20px',
      margin: '20px',
      maxWidth: '400px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>Step Counter</h2>
      <p>Initial Value: {initialValue}</p>
      <p>Step: {step}</p>
      
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>
        Current Count: <strong>{count}</strong>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={increment} style={buttonStyle}>Increment (+{step})</button>
        <button onClick={decrement} style={buttonStyle}>Decrement (-{step})</button>
        <button onClick={reset} style={{ ...buttonStyle, backgroundColor: '#dc3545' }}>Reset</button>
      </div>

      <div>
        <p>Total Operations: {operationCount}</p>
        <p>Last {lastFive.length} values:</p>
        <ul>
          {lastFive.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 15px',
  margin: '0 10px 10px 0',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '1rem'
};

export default StepCounter;