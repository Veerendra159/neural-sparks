import React from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
// removed wrong imports for ResultView, api, styles
// styles.css will be imported in App.js
// api is imported in App.js when calling analyze

const CodeInput = ({ value, onChange, darkMode }) => {
  return (
    <div className="code-input">
      <CodeMirror
        value={value}
        height="300px"
        extensions={[javascript({ jsx: true })]}
        theme={darkMode ? "dark" : "light"}
        onChange={(value) => onChange(value)}
      />
    </div>
  );
};

export default CodeInput;

