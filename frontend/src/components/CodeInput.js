import React, { useState } from 'react';
import { detectLanguage, reviewCode, analyzeCode, optimizeCode } from '../services/api';
import Loader from './Loader';
import '../styles.css';

const CodeInput = ({ onResultsUpdate }) => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [optimizationType, setOptimizationType] = useState('performance');

  const handleCodeChange = (e) => {
    setCode(e.target.value);
    setError('');
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  const handleOptimizationTypeChange = (e) => {
    setOptimizationType(e.target.value);
  };

  const autoDetectLanguage = async () => {
    if (!code.trim()) {
      setError('Please enter some code first');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      const result = await detectLanguage(code);
      setLanguage(result.detected_language || 'python');
    } catch (err) {
      setError(`Auto-detect failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to review');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await reviewCode(code, language);
      onResultsUpdate({
        type: 'review',
        data: result,
        originalCode: code,
        language,
      });
    } catch (err) {
      setError(`Review failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await analyzeCode(code, language);
      onResultsUpdate({
        type: 'analysis',
        data: result,
        originalCode: code,
        language,
      });
    } catch (err) {
      setError(`Analysis failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleOptimizeCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to optimize');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await optimizeCode(code, language, optimizationType);
      onResultsUpdate({
        type: 'optimization',
        data: result,
        originalCode: code,
        language,
        optimizationType,
      });
    } catch (err) {
      setError(`Optimization failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleClearCode = () => {
    setCode('');
    setLanguage('python');
    setError('');
  };

  return (
    <div className="code-input-container">
      <h2>Code Input</h2>
      
      {error && <div className="error-message">{error}</div>}

      <div className="controls-section">
        <div className="control-group">
          <label htmlFor="language-select">Language:</label>
          <select
            id="language-select"
            value={language}
            onChange={handleLanguageChange}
            disabled={loading}
            className="select-control"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="csharp">C#</option>
            <option value="php">PHP</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="optimization-type">Optimization Type:</label>
          <select
            id="optimization-type"
            value={optimizationType}
            onChange={handleOptimizationTypeChange}
            disabled={loading}
            className="select-control"
          >
            <option value="performance">Performance</option>
            <option value="readability">Readability</option>
            <option value="security">Security</option>
            <option value="all">All Aspects</option>
          </select>
        </div>

        <button
          onClick={autoDetectLanguage}
          disabled={loading || !code.trim()}
          className="btn btn-secondary"
          title="Auto-detect programming language"
        >
          🔍 Auto-Detect
        </button>
      </div>

      <textarea
        value={code}
        onChange={handleCodeChange}
        placeholder="Paste your code here..."
        className="code-textarea"
        disabled={loading}
        rows={15}
      />

      <div className="button-group">
        <button
          onClick={handleReviewCode}
          disabled={loading || !code.trim()}
          className="btn btn-primary"
        >
          {loading ? 'Reviewing...' : '📋 Review Code'}
        </button>
        <button
          onClick={handleAnalyzeCode}
          disabled={loading || !code.trim()}
          className="btn btn-primary"
        >
          {loading ? 'Analyzing...' : '🔍 Analyze Code'}
        </button>
        <button
          onClick={handleOptimizeCode}
          disabled={loading || !code.trim()}
          className="btn btn-primary"
        >
          {loading ? 'Optimizing...' : '⚡ Optimize Code'}
        </button>
        <button
          onClick={handleClearCode}
          disabled={loading}
          className="btn btn-secondary"
        >
          🗑️ Clear
        </button>
      </div>

      {loading && <Loader />}
    </div>
  );
};

export default CodeInput;