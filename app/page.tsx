"use client";

import { useState } from "react";
import WellListPanel from "@/components/WellListPanel";
import DataVisualization from "@/components/DataVisualization";
import Chatbot from "@/components/Chatbot";
import HeaderTabs from "@/components/HeaderTabs";
import { Menu, MessageCircle, CrossIcon } from "lucide-react";

export default function Home() {
  const [selectedWell, setSelectedWell] = useState<string | null>(null);
  const [wellData, setWellData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>("Drilling Monitoring");
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-semibold text-gray-900">
                Drill AI Intelligence Platform
              </h1>
            </div>

            {/* Navigation and Controls */}
            <div className="block sm:hidden items-center space-x-6">
              <button
                onClick={() => setIsPanelOpen(!isPanelOpen)}
                className="px-3 py-2 bg-gray-200 text-gray-700 text-sm rounded-md hover:bg-gray-300 transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
            <div className="hidden sm:block sm:flex items-center justify-between">
              <HeaderTabs
                setActiveTab={setActiveTab}
                activeTab={activeTab}
                setWellData={setWellData}
              />
            </div>
          </div>
          <div
            className={`sm:hidden flex flex-col items-center justify-between ${
              isPanelOpen ? "block" : "hidden"
            }`}
          >
            <HeaderTabs
              setActiveTab={setActiveTab}
              activeTab={activeTab}
              setWellData={setWellData}
            />

            <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-gray-200 h-64 lg:h-full">
              <WellListPanel
                selectedWell={selectedWell}
                onWellSelect={setSelectedWell}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)]">
        {/* Left Sidebar - Well List */}
        <div className="hidden sm:block w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-gray-200 h-64 lg:h-full">
          <WellListPanel
            selectedWell={selectedWell}
            onWellSelect={setSelectedWell}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Data Visualization */}
          <div className="flex-1 p-3 lg:p-6 min-h-0">
            <DataVisualization
              selectedWell={selectedWell}
              wellData={wellData}
              activeTab={activeTab}
            />
          </div>

          <div
            className={`${
              isChatbotOpen ? "hidden" : "block"
            } sm:hidden absolute bottom-[30px] right-[30px]`}
          >
            <MessageCircle
              onClick={() => setIsChatbotOpen(!isChatbotOpen)}
              className="w-10 h-10 text-blue-500"
            />
          </div>

          <div
            className={`${
              isChatbotOpen ? "block" : "hidden"
            } sm:hidden absolute top-0 right-0 w-[80%] h-[90vh] bg-white border-l border-gray-200`}
          >
            <Chatbot
              selectedWell={selectedWell}
              wellData={wellData}
              setIsChatbotOpen={setIsChatbotOpen}
            />
          </div>

          {/* Right Sidebar - Chatbot */}
          <div className="hidden sm:block w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-gray-200 h-96 lg:h-full">
            <Chatbot
              selectedWell={selectedWell}
              wellData={wellData}
              setIsChatbotOpen={setIsChatbotOpen}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
