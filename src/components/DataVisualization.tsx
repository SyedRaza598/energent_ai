"use client";

import { useState, useEffect } from "react";
import {
  ComposedChart,
  LineChart,
  Line,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

interface DataVisualizationProps {
  selectedWell: string | null;
  wellData: Array<any>;
  activeTab: string;
}

// Mock data for visualization (will be replaced with real data from Excel)
const generateMockData = () => {
  const data = [];
  for (let depth = 1267; depth <= 1277; depth += 1) {
    data.push({
      depth,
      rockComposition: {
        SH: Math.random() * 0.7 + 0.3, // 0.3 to 1.0
        SS: Math.random() * 0.7 + 0.3, // 0.3 to 1.0
        LS: 0, // Usually 0 in this dataset
        LB: 0, // Not in the data
        DOL: 0, // Usually 0 in this dataset
        ANH: 0, // Usually 0 in this dataset
        Coal: 0, // Usually 0 in this dataset
        Salt: 0, // Usually 0 in this dataset
      },
      DT: 569 + Math.random() * 216, // 569 to 785 range
      GR: 737 + Math.random() * 334, // 737 to 1071 range
    });
  }
  return data;
};

const rockColors = {
  SH: "#8B4513",
  SS: "#D2B48C",
  LS: "#F5DEB3",
  LB: "#DEB887",
  DOL: "#CD853F",
  ANH: "#A0522D",
  Coal: "#2F4F4F",
  Salt: "#F0F8FF",
};

export default function DataVisualization({
  selectedWell,
  wellData,
  activeTab,
}: DataVisualizationProps) {
  const [data, setData] = useState(generateMockData());

  useEffect(() => {
    if (wellData && Array.isArray(wellData)) {
      // Process uploaded Excel data here
      setData(wellData);
    } else if (wellData) {
      // If wellData exists but is not an array, convert it or use mock data
      console.warn("wellData is not an array, using mock data instead");
      setData([]);
    }
  }, [wellData]);

  if (!selectedWell) {
    return (
      <div className="flex items-center justify-center h-full bg-white rounded-lg shadow-sm">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Select a Well
          </h3>
          <p className="text-gray-500">
            Choose a well from the list to view its drilling data
          </p>
        </div>
      </div>
    );
  }

  // Ensure data is always an array
  const chartData = Array.isArray(data) ? data : [];

  return (
    <div className="h-full bg-white">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {activeTab} - {selectedWell}
        </h2>
        <p className="text-gray-600">Depth-based analysis and visualization</p>
      </div>

      <div className="flex flex-col lg:flex-row h-auto sm:h-[calc(100%-120px)]">
        {/* Rock Composition Chart */}
        <div className="flex-1 flex flex-col p-4 border-b lg:border-b-0 lg:border-r border-gray-200 h-full">
          <div className="mb-4">
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              Rock Composition
            </h3>
            <div className="flex flex-wrap gap-3 text-xs">
              {Object.entries(rockColors).map(([rock, color]) => (
                <div key={rock} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: color }}
                  ></div>
                  <span className="text-gray-600">{rock}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 h-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="depth"
                  type="number"
                  scale="linear"
                  domain={["dataMin", "dataMax"]}
                  label={{
                    value: "Depth (ft)",
                    position: "insideBottom",
                    offset: -5,
                  }}
                />
                <YAxis
                  domain={[0, 1]}
                  label={{
                    value: "Composition (%)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip
                  formatter={(value, name) => [
                    `${(Number(value) * 100).toFixed(1)}%`,
                    name,
                  ]}
                  labelFormatter={(depth) => `Depth: ${depth} ft`}
                />
                {Object.entries(rockColors).map(([rock, color]) => (
                  <Area
                    key={rock}
                    type="monotone"
                    dataKey={`rockComposition.${rock}`}
                    stackId="1"
                    stroke={color}
                    fill={color}
                    name={rock}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DT (Delta T) Chart */}
        <div className="flex-1 flex flex-col p-4 border-b lg:border-b-0 lg:border-r border-gray-200 h-80 lg:h-auto">
          <div className="mb-4">
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              DT (Delta T)
            </h3>
            <p className="text-sm text-gray-600">Sonic log measurements</p>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="depth"
                  type="number"
                  scale="linear"
                  domain={["dataMin", "dataMax"]}
                  label={{
                    value: "Depth (ft)",
                    position: "insideBottom",
                    offset: -5,
                  }}
                />
                <YAxis
                  domain={[500, 800]}
                  label={{
                    value: "DT (μs/ft)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(2)} μs/ft`,
                    "DT",
                  ]}
                  labelFormatter={(depth) => `Depth: ${depth} ft`}
                />
                <Line
                  type="monotone"
                  dataKey="DT"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GR (Gamma Ray) Chart */}
        <div className="flex-1 flex flex-col p-4 h-80 lg:h-auto">
          <div className="mb-4">
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              GR (Gamma Ray)
            </h3>
            <p className="text-sm text-gray-600">Natural gamma radiation</p>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="depth"
                  type="number"
                  scale="linear"
                  domain={["dataMin", "dataMax"]}
                  label={{
                    value: "Depth (ft)",
                    position: "insideBottom",
                    offset: -5,
                  }}
                />
                <YAxis
                  domain={[700, 1100]}
                  label={{
                    value: "GR (API)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(2)} API`,
                    "GR",
                  ]}
                  labelFormatter={(depth) => `Depth: ${depth} ft`}
                />
                <Line
                  type="monotone"
                  dataKey="GR"
                  stroke="#dc2626"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
