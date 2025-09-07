"use client";

interface Well {
  id: string;
  name: string;
  depth: number;
}

interface WellListPanelProps {
  selectedWell: string | null;
  onWellSelect: (wellId: string) => void;
}

const mockWells: Well[] = [
  { id: "well-a", name: "Well A", depth: 5000 },
  { id: "well-aa", name: "Well AA", depth: 4500 },
  { id: "well-aaa", name: "Well AAA", depth: 5200 },
  { id: "well-b", name: "Well B", depth: 4800 },
];

const WellListPanel = ({ selectedWell, onWellSelect }: WellListPanelProps) => {
  return (
    <div className={`h-full bg-white flex flex-col w-full`}>
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Well List</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {mockWells.map((well) => (
          <div
            key={well.id}
            onClick={() => onWellSelect(well.id)}
            className={`p-4 cursor-pointer transition-colors hover:bg-gray-50 ${
              selectedWell === well.id
                ? "bg-blue-100 border-l-4 border-l-blue-500"
                : "border-b border-gray-100"
            }`}
          >
            <div className="flex flex-col">
              <span className="font-medium text-gray-900">{well.name}</span>
              <span className="text-sm text-gray-600">
                Depth: {well.depth.toLocaleString()} ft
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WellListPanel;
