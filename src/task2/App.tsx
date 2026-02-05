import { useState } from 'react';
import CounterApp from './task1/CounterApp';
import UserApp from './task2/UserApp';

function App() {
  const [currentLab, setCurrentLab] = useState<'lab1' | 'lab2'>('lab1');

  return (
    <div>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <button onClick={() => setCurrentLab('lab1')}>Lab 3.1: Counter</button>
        <button onClick={() => setCurrentLab('lab2')}>Lab 3.2: Data Fetching</button>
      </div>
      
      {currentLab === 'lab1' ? <CounterApp /> : <UserApp />}
    </div>
  );
}

export default App;