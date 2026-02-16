import React from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";

const CodeEditor = ({ code, setCode, theme }) => {
  return (
    <div className="code-editor">
      <CodeMirror
        value={code}
        height="300px"
        extensions={[javascript()]}
        theme={theme === "dark" ? oneDark : "light"}
        onChange={(value) => setCode(value)}
      />
    </div>
  );
};

export default CodeEditor;
