import React, { useState } from 'react';
import '../styles.css';

const ResultView = ({ results }) => {
  const [activeTab, setActiveTab] = useState('summary');
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!results) {
    return (
      <div className="result-view-container empty">
        <div className="empty-state">
          <p>No results yet. Run code review, analysis, or optimization to see results here.</p>
        </div>
      </div>
    );
  }

  const { type, data, originalCode, language, optimizationType } = results;

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const renderReviewResults = () => (
    <div className="results-section">
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          Summary
        </button>
        <button
          className={`tab ${activeTab === 'issues' ? 'active' : ''}`}
          onClick={() => setActiveTab('issues')}
        >
          Issues
        </button>
        <button
          className={`tab ${activeTab === 'suggestions' ? 'active' : ''}`}
          onClick={() => setActiveTab('suggestions')}
        >
          Suggestions
        </button>
      </div>

      {activeTab === 'summary' && (
        <div className="tab-content">
          <div className="review-summary">
            <div className="summary-item">
              <span className="label">Quality Score:</span>
              <span className="value">{data.quality_score || 'N/A'}/100</span>
            </div>
            <div className="summary-item">
              <span className="label">Overall Assessment:</span>
              <span className="value">{data.overall_assessment || 'Pending'}</span>
            </div>
            <div className="summary-item">
              <span className="label">Language:</span>
              <span className="value">{language}</span>
            </div>
          </div>
          {data.summary && (
            <div className="section">
              <h4>Summary</h4>
              <p>{data.summary}</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'issues' && (
        <div className="tab-content">
          {data.issues && data.issues.length > 0 ? (
            <div className="issues-list">
              {data.issues.map((issue, idx) => (
                <div key={idx} className={`issue issue-${issue.severity || 'medium'}`}> 
                  <div className="issue-header">
                    <span className={`severity ${issue.severity || 'medium'}`}>  
                      {issue.severity ? issue.severity.toUpperCase() : 'MEDIUM'}
                    </span>
                    <span className="issue-title">{issue.title || `Issue ${idx + 1}`}</span>
                  </div>
                  <p className="issue-description">{issue.description}</p>
                  {issue.line_number && (
                    <p className="issue-location">Line: {issue.line_number}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-issues">No issues found! Your code looks great.</p>
          )}
        </div>
      )}

      {activeTab === 'suggestions' && (
        <div className="tab-content">
          {data.suggestions && data.suggestions.length > 0 ? (
            <div className="suggestions-list">
              {data.suggestions.map((suggestion, idx) => (
                <div key={idx} className="suggestion">
                  <h5>{suggestion.title || `Suggestion ${idx + 1}`}</h5>
                  <p>{suggestion.description}</p>
                  {suggestion.example && (
                    <div className="suggestion-example">
                      <strong>Example:</strong>
                      <pre>{suggestion.example}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p>No suggestions at this time.</p>
          )}
        </div>
      )}
    </div>
  );

  const renderAnalysisResults = () => (
    <div className="results-section"> 
      {data.bugs && (
        <div className="section">
          <h4>🐛 Bugs Detected</h4>
          {data.bugs.length > 0 ? (
            <ul className="analysis-list">
              {data.bugs.map((bug, idx) => (
                <li key={idx} className="bug-item">
                  <strong>{bug.type}:</strong> {bug.description}
                </li>
              ))}
            </ul>
          ) : (
            <p>No bugs detected.</p>
          )}
        </div>
      )}

      {data.performance_issues && (
        <div className="section">
          <h4>⚠️ Performance Issues</h4>
          {data.performance_issues.length > 0 ? (
            <ul className="analysis-list">
              {data.performance_issues.map((perf, idx) => (
                <li key={idx} className="perf-item">
                  <strong>{perf.issue}:</strong> {perf.suggestion}
                </li>
              ))}
            </ul>
          ) : (
            <p>No performance issues found.</p>
          )}
        </div>
      )}

      {data.best_practices && (
        <div className="section">
          <h4>✓ Best Practices</h4>
          {data.best_practices.length > 0 ? (
            <ul className="analysis-list">
              {data.best_practices.map((practice, idx) => (
                <li key={idx} className="practice-item">
                  {practice}
                </li>
              ))}
            </ul>
          ) : (
            <p>Review best practices for this code.</p>
          )}
        </div>
      )}
    </div>
  );

  const renderOptimizationResults = () => (
    <div className="results-section">
      <div className="optimization-info">
        <p><strong>Optimization Type:</strong> {optimizationType}</p>
      </div>

      {data.optimized_code && (
        <div className="section">
          <h4>Optimized Code</h4>
          <div className="code-block">
            <pre>{data.optimized_code}</pre>
            <button
              className="copy-btn"
              onClick={() => copyToClipboard(data.optimized_code, 0)}
            >
              {copiedIndex === 0 ? '✓ Copied' : '📋 Copy'}
            </button>
          </div>
        </div>
      )}

      {data.explanation && (
        <div className="section">
          <h4>Changes Made</h4>
          <p>{data.explanation}</p>
        </div>
      )}

      {data.improvements && (
        <div className="section">
          <h4>Improvements</h4>
          <ul className="improvements-list">
            {data.improvements.map((improvement, idx) => (
              <li key={idx}>{improvement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <div className="result-view-container">
      <div className="result-header">
        <h2>
          {type === 'review' && '📋 Code Review Results'}
          {type === 'analysis' && '🔍 Analysis Results'}
          {type === 'optimization' && '⚡ Optimization Results'}
        </h2>
      </div>

      {type === 'review' && renderReviewResults()}
      {type === 'analysis' && renderAnalysisResults()}
      {type === 'optimization' && renderOptimizationResults()}
    </div>
  );
};

export default ResultView;