import React, { useState, useEffect } from 'react';
import CodeInput from './components/CodeInput';
import ResultView from './components/ResultView';
import { getHealthStatus } from './services/api';
import './styles.css';

function App() {
  const [results, setResults] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [statusMessage, setStatusMessage] = useState('Checking backend connection...');

  useEffect(() => {
    checkBackendStatus();
    // Check backend status every 30 seconds
    const interval = setInterval(checkBackendStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const checkBackendStatus = async () => {
    try {
      const health = await getHealthStatus();
      setBackendStatus('online');
      setStatusMessage('Backend is online and ready ✓');
    } catch (error) {
      setBackendStatus('offline');
      setStatusMessage('Backend is offline. Please ensure the FastAPI server is running on http://localhost:8000');
    }
  };

  const handleResultsUpdate = (newResults) => {
    setResults(newResults);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 CodeRefine</h1>
          <p className="subtitle">Generative AI–Powered Code Review & Optimization Engine</p>
          
          <div className={`status-badge status-${backendStatus}`}> 
            <span className="status-dot"></span>
            {statusMessage}
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="grid">
            <div className="input-section">
              <CodeInput onResultsUpdate={handleResultsUpdate} />
            </div>
            <div className="result-section">
              <ResultView results={results} />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 CodeRefine. Powered by HuggingFace & Google Gemini AI</p>
      </footer>
    </div>
  );
}

export default App;