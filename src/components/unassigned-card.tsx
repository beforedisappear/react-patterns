import { Card } from "../App";

export function UnassignedCard({
  handleCardDragStart,
  card,
  actions,
  icon,
}: {
  handleCardDragStart: (card: Card) => void;
  card: Card;
  actions: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.preventDefault();
        e.stopPropagation();
        
        handleCardDragStart(card);
      }}
      className="bg-gray-50 p-3 rounded border border-gray-200"
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">{icon}</div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
    </div>
  );
}
