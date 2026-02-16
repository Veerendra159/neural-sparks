import React from "react";

const HistoryPanel = ({ history }) => {
  return (
    <div className="history-panel">
      <h3>History</h3>
      {history.length === 0 && <p>No previous code</p>}
      {history.map((item, index) => (
        <div key={index} className="history-item">
          {item.substring(0, 50)}...
        </div>
      ))}
    </div>
  );
};

export default HistoryPanel;
