import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import CodeInput from "./components/CodeInput";
import ResultView from "./components/ResultView";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [result, setResult] = useState(null);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="main-panel">
        <CodeInput setResult={setResult} darkMode={darkMode} />
        <ResultView result={result} darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
