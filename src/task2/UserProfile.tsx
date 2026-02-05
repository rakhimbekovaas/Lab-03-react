import React, { useState, useEffect, useCallback } from 'react';
import './styles.css';
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

interface UserProfileProps {
  userId: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [abortController, setAbortController] = useState<AbortController | null>(null);

  // Функция загрузки пользователя
  const fetchUser = useCallback(async (signal: AbortSignal) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`,
        { signal }
      );
      
      if (!response.ok) {
        throw new Error(`Failed to fetch user: ${response.status}`);
      }
      
      const data = await response.json();
      setUser(data);
    } catch (err) {
      // Игнорируем ошибку, если запрос был отменён
      if (err instanceof Error && err.name === 'AbortError') {
        console.log('Fetch aborted');
        return;
      }
      setError(err instanceof Error ? err.message : 'Unknown error');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Основной эффект с cleanup
  useEffect(() => {
    const controller = new AbortController();
    setAbortController(controller);
    
    fetchUser(controller.signal);
    
    // Cleanup функция - отменяет запрос при размонтировании или изменении userId
    return () => {
      controller.abort();
      console.log('Cleanup: aborting request');
    };
  }, [fetchUser]);

  // Обработчик обновления вручную
  const handleManualRefresh = () => {
    if (abortController) {
      abortController.abort(); // Отменяем текущий запрос
    }
    
    const controller = new AbortController();
    setAbortController(controller);
    fetchUser(controller.signal);
  };

  // Отображение
  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>
          <div className="spinner"></div>
          Loading user #{userId}...
        </div>
        <button onClick={handleManualRefresh} style={refreshButtonStyle}>
          Cancel & Refresh
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle}>
        <div style={errorStyle}>❌ Error: {error}</div>
        <button onClick={handleManualRefresh} style={refreshButtonStyle}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>User Profile #{user?.id}</h3>
        <button onClick={handleManualRefresh} style={refreshButtonStyle}>
          ↻ Refresh
        </button>
      </div>
      
      <div style={userInfoStyle}>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Phone:</strong> {user?.phone}</p>
        <p><strong>Website:</strong> 
          <a href={`http://${user?.website}`} target="_blank" rel="noopener noreferrer">
            {user?.website}
          </a>
        </p>
        <p><strong>Company:</strong> {user?.company.name}</p>
      </div>
      
      <div style={explanationStyle}>
        <p><strong>How useEffect works:</strong></p>
        <ul>
          <li><code>useEffect</code> runs when component mounts or <code>userId</code> changes</li>
          <li><strong>Dependency array</strong> <code>[userId]</code> controls when effect re-runs</li>
          <li><strong>Cleanup function</strong> aborts fetch if component unmounts or userId changes</li>
          <li><strong>AbortController</strong> prevents memory leaks and cancels pending requests</li>
        </ul>
      </div>
    </div>
  );
};

// Стили
const containerStyle = {
  border: '1px solid #ccc',
  borderRadius: '10px',
  padding: '20px',
  margin: '20px 0',
  backgroundColor: '#f9f9f9',
  maxWidth: '500px'
};

const loadingStyle = {
  color: '#007bff',
  fontSize: '1.1rem',
  display: 'flex',
  alignItems: 'center',
  gap: '10px'
};

const errorStyle = {
  color: '#dc3545',
  fontSize: '1.1rem',
  marginBottom: '15px'
};

const userInfoStyle = {
  backgroundColor: 'white',
  padding: '15px',
  borderRadius: '8px',
  margin: '15px 0'
};

const refreshButtonStyle = {
  padding: '8px 15px',
  backgroundColor: '#6c757d',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '0.9rem',
  marginTop: '10px'
};

const explanationStyle = {
  marginTop: '20px',
  padding: '15px',
  backgroundColor: '#e9ecef',
  borderRadius: '8px',
  fontSize: '0.9rem'
};

export default UserProfile;