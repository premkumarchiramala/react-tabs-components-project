import { useState } from "react";
import TabContent from "./TabContent";

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }

    if (e.key === "ArrowLeft") {
      setActiveTab((prev) =>
        prev === 0 ? tabs.length - 1 : prev - 1
      );
    }
  };

  return (
    <div className="tabs-container">
      <div className="tabs-header">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tab-btn ${
              activeTab === index ? "active" : ""
            }`}
            onClick={() => setActiveTab(index)}
            onKeyDown={handleKeyDown}
            disabled={tab.disabled}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <TabContent content={tabs[activeTab].content} />
    </div>
  );
};

export default Tabs;