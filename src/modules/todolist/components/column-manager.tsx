import { ReactNode } from "react";

export function ColumnManager({
  onAddColumn,
  toggleShowUnassignedColumn,
  showUnassignedColumn,
  searchInput,
}: {
  onAddColumn: () => void;
  toggleShowUnassignedColumn: () => void;
  showUnassignedColumn: boolean;
  searchInput: ReactNode;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <button
          onClick={onAddColumn}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Column
        </button>
        <button
          onClick={toggleShowUnassignedColumn}
          className={`px-4 py-2 rounded border ${
            showUnassignedColumn
              ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {showUnassignedColumn ? "Hide Unassigned" : "Show Unassigned"}
        </button>
      </div>
      <div className="w-64">{searchInput}</div>
    </div>
  );
}
