import React, { useState } from "react";

const Tabs = ({ sections }) => {
  const [active, setActive] = useState(Object.keys(sections)[0]);
  return (
    <div>
      <div className="tabs">
        {Object.keys(sections).map((tab) => (
          <button
            key={tab}
            className={tab === active ? "active" : ""}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-content">{sections[active]}</div>
    </div>
  );
};

export default Tabs;
