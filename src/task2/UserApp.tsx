import React, { useState } from 'react';
import UserProfile from './UserProfile';

const UserApp: React.FC = () => {
  const [userId, setUserId] = useState<number>(1);

  const handleRefresh = () => {
    // Генерация случайного userId от 1 до 10
    const randomId = Math.floor(Math.random() * 10) + 1;
    setUserId(randomId);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lab 3.2: Data Loading with useEffect</h2>
      <p>This component demonstrates data fetching with useEffect, including loading states, error handling, and cleanup.</p>
      
      <div style={{ marginBottom: '20px' }}>
        <p><strong>Current User ID:</strong> {userId}</p>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={() => setUserId(1)}
            style={buttonStyle}
          >
            User 1
          </button>
          <button 
            onClick={() => setUserId(2)}
            style={buttonStyle}
          >
            User 2
          </button>
          <button 
            onClick={() => setUserId(3)}
            style={buttonStyle}
          >
            User 3
          </button>
          <button 
            onClick={handleRefresh}
            style={{ ...buttonStyle, backgroundColor: '#28a745' }}
          >
            Random User (1-10)
          </button>
        </div>
      </div>

      <UserProfile userId={userId} />

      <div style={{ marginTop: '40px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h3>Explanation: useEffect and Dependencies</h3>
        <p>
          <strong>useEffect</strong> runs after the component renders. The dependency array <code>[userId]</code> 
          tells React to re-run the effect whenever <code>userId</code> changes.
        </p>
        <p>
          When you click "User 1", "User 2", etc., the <code>userId</code> state changes, triggering useEffect 
          to fetch new data for that user ID.
        </p>
        <p>
          The <code>loading</code> state shows a loading message while fetching, and <code>error</code> state 
          handles any fetch errors.
        </p>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 15px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '1rem'
};

export default UserApp;