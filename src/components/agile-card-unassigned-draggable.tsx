import { Card } from "../App";

export function AgileCardUnassignedDraggable({
  children,
  card,
  handleCardDragStart,
}: {
  children: React.ReactNode;
  card: Card;
  handleCardDragStart: (e: React.DragEvent<HTMLDivElement>, card: Card) => void;
}) {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      className="bg-gray-50 p-3 rounded border border-gray-200"
    >
      {children}
    </div>
  );
}
