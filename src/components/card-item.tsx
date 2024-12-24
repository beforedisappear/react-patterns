import { FC } from "react";
import { Card } from "../App";
import { DragHandle } from "./drag-handle";

type TItemProps = {
    setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
    setIsCardModalOpen: (arg0: boolean) => void;
    deleteCard(id: string): void;
    card: Card;
}


export const CardItem: FC<TItemProps> = ({setEditingCard, setIsCardModalOpen, deleteCard, card}) => {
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
          onClick={() => {
            setEditingCard(card);
            setIsCardModalOpen(true);
          }}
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
