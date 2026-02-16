import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import "./ResultView.css";
import CodeMirror from "@uiw/react-codemirror";
import { oneDark } from "@codemirror/theme-one-dark";
import { javascript } from "@codemirror/lang-javascript";

const ResultView = ({ result, darkMode }) => {
  const [activeTab, setActiveTab] = useState(0);

  const backgroundColor = darkMode ? "#1e1e2f" : "#f5f5f5";

  return (
    <div
      className="result-view"
      style={{
        background: backgroundColor,
        borderRadius: "10px",
        padding: "15px",
        transition: "all 0.3s ease",
      }}
    >
      <Tabs
        selectedIndex={activeTab}
        onSelect={(index) => setActiveTab(index)}
      >
        <TabList>
          <Tab>Original</Tab>
          <Tab>Optimized</Tab>
          <Tab>Suggestions</Tab>
        </TabList>

        <TabPanel>
          <CodeMirror
            value={result?.original || "// Original code will appear here"}
            extensions={[javascript()]}
            theme={darkMode ? oneDark : undefined}
            readOnly
          />
        </TabPanel>

        <TabPanel>
          <CodeMirror
            value={result?.optimized || "// Optimized code will appear here"}
            extensions={[javascript()]}
            theme={darkMode ? oneDark : undefined}
            readOnly
          />
        </TabPanel>

        <TabPanel>
          <CodeMirror
            value={result?.suggestions || "// Suggestions will appear here"}
            extensions={[javascript()]}
            theme={darkMode ? oneDark : undefined}
            readOnly
          />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ResultView;
