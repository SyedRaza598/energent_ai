"use client";

import FileUpload from "./FileUpload";

interface iHeaderTabsProps {
  setActiveTab: (tab: string) => void;
  activeTab: string;
  setWellData: (data: Array<any>) => void;
}

const tabs = ["Drilling Monitoring", "Offset Wells Map", "Bit Summary"];

const HeaderTabs = ({
  setActiveTab,
  activeTab,
  setWellData,
}: iHeaderTabsProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-left sm:items-center space-y-6 sm:space-y-0 space-x-6">
      {/* Navigation Tabs */}
      <div className="w-full flex flex-col sm:flex-row items-left sm:items-center space-x-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab
                ? "bg-blue-500 text-white"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-3">
        <button className="px-3 py-2 bg-green-500 text-white text-sm rounded-md hover:bg-green-600 transition-colors">
          Filter
        </button>
        <FileUpload onDataUpload={setWellData} />
        <button className="px-3 py-2 bg-gray-200 text-gray-700 text-sm rounded-md hover:bg-gray-300 transition-colors">
          1x
        </button>
        <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
        <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default HeaderTabs;
