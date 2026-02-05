import { useState } from 'react';
import CounterApp from './task1/CounterApp';
import UserApp from './task2/UserApp';

function App() {
  const [currentLab, setCurrentLab] = useState<'lab1' | 'lab2'>('lab1');

  return (
    <div style={{ padding: '20px' }}>
      <h1>React Lab 03: Components and Hooks</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <button 
          onClick={() => setCurrentLab('lab1')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: currentLab === 'lab1' ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Lab 3.1: Counter with State
        </button>
        
        <button 
          onClick={() => setCurrentLab('lab2')}
          style={{
            padding: '10px 20px',
            backgroundColor: currentLab === 'lab2' ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Lab 3.2: Data Fetching with useEffect
        </button>
      </div>
      
      {currentLab === 'lab1' ? <CounterApp /> : <UserApp />}
    </div>
  );
}

export default App;