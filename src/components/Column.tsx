import { useState } from "react";
import { DragHandle } from "./DragHandle";

interface ColumnProps {
  butttons: React.ReactNode;
  isAddCardButtonBordered: boolean;
  isDraggble: boolean;
  isDragOver: boolean;
  title: string;
  renderCards: (searchValue: string) => React.ReactNode;
  handleAddCard: () => void;
  handleCardDragOver: (e: React.DragEvent) => void;
  handleCardDrop: (e: React.DragEvent) => void;
  handleDragStart: (e: React.DragEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleDragEnd: () => void;
}

export function Column({
  butttons,
  isAddCardButtonBordered,
  isDraggble,
  isDragOver,
  title,
  renderCards,
  handleAddCard,
  handleCardDragOver,
  handleCardDrop,
  handleDragStart,
  handleDragOver,
  handleDrop,
  handleDragEnd,
}: ColumnProps) {
  const [searchValue, setSearchValue] = useState<string>("");

  return (
    <div
      draggable={isDraggble}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDragOver ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className="flex gap-2">{butttons}</div>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div
        className={`space-y-2 min-h-[50px] ${
          isAddCardButtonBordered
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={handleCardDragOver}
        onDrop={handleCardDrop}
      >
        {renderCards(searchValue)}
        <button
          onClick={handleAddCard}
          className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
        >
          + Add Card
        </button>
      </div>
    </div>
  );
}
