import { DragHandle } from "../../../../shared/ui/drag-handle.tsx";
import { Card } from "../../../../shared/api/todo-api.ts";

type Props = {
  card: Card;
  handleEditCard: (card: Card) => void;
  deleteCard: (cardId: string) => void;
};
export const CardContent = ({ card, handleEditCard, deleteCard }: Props) => {
  return (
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
  );
};
