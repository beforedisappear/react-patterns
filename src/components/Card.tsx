import { Card as CardType } from "../interfaces";
import { DragHandle } from "./DragHandle";

interface CardProps<T extends CardType> {
  card: T;
  onDragStart(e: React.DragEvent<HTMLDivElement>, card: T): void;
  onDragOver?(e: React.DragEvent<HTMLDivElement>, cardId: T["id"]): void;
  onDrop?(
    e: React.DragEvent<HTMLDivElement>,
    columnId: T["columnId"],
    cardId: T["id"],
  ): void;
  onDragEnd?(): void;
  isDragging?: boolean;
  isDragOver?: boolean;
  onEditButtonClick(card: T): void;
  onDeleteButtonClick(cardId: T["id"]): void;
  restrictedWidth?: boolean;
}

export const Card = <T extends CardType>({
  card,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
  isDragOver,
  onEditButtonClick,
  onDeleteButtonClick,
  restrictedWidth,
}: CardProps<T>) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, card)}
      onDragOver={onDragOver && ((e) => onDragOver(e, card.id))}
      onDrop={onDrop && ((e) => onDrop(e, card.columnId, card.id))}
      onDragEnd={onDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 ${
        restrictedWidth ? "max-w-[300px]" : ""
      } ${isDragging ? "opacity-50" : ""} ${
        isDragOver ? "border-t-4 border-t-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEditButtonClick(card)}
            className="text-gray-600 hover:text-gray-800 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDeleteButtonClick(card.id)}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
