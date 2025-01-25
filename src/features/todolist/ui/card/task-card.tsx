import { DragIcon } from "../../../../shared/ui/drag-icon.tsx";
import { Card } from "../../../../shared/api/todo-api.ts";

type Props = {
  card: Card;
  handleEditCard: (card: Card) => void;
  deleteCard: (cardId: string) => void;
  draggedCardId: string | null;
  dragOverCardId: string | null;
  getDragProps: (card: Card) => React.HTMLAttributes<HTMLDivElement>;
};
export const TaskCard = ({
  card,
  handleEditCard,
  deleteCard,
  draggedCardId,
  dragOverCardId,
  getDragProps,
}: Props) => {
  const getCardWrapperStyle = () => {
    return `bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
      draggedCardId === card.id ? "opacity-50" : ""
    } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`;
  };
  
  return (
    <div key={card.id} draggable {...getDragProps(card)} className={getCardWrapperStyle()}>
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragIcon />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleEditCard(card)}
            className="text-gray-600 hover:text-gray-800 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => deleteCard(card.id)}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
