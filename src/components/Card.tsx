import { DragHandle } from "./DragHandle";

interface CardProps {
  butttons: React.ReactNode;
  description: string;
  isDragged?: boolean;
  isDragOver?: boolean;
  title: string;
  handleDragStart: (e: React.DragEvent) => void;
  handleDragOver?: (e: React.DragEvent) => void;
  handleDrop?: (e: React.DragEvent) => void;
  handleDragEnd?: () => void;
}

export function Card({
  butttons,
  description,
  isDragged,
  isDragOver,
  title,
  handleDragStart,
  handleDragOver,
  handleDrop,
  handleDragEnd,
}: CardProps) {
  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDragged ? "opacity-50" : ""
      } ${isDragOver ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
        <div className="flex gap-2">{butttons}</div>
      </div>
    </div>
  );
}
