import { Card } from "@/entities/Card";
import { useModalStore } from "@/shared/ui/Modal";
import { DragHandle } from "@/shared/ui/DragAndDrop";

type ColumnCardProps = {
  card: Card;
  className?: string;
  setEditingCard: (card: Card) => void;
  deleteCard: (id: string) => void;
};

export const ColumnCard = ({
  card,
  className,
  setEditingCard,
  deleteCard,
}: ColumnCardProps) => {
  const { toggleModal } = useModalStore();

  return (
    <div className={className}>
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-s text-gray-600">{card.description}</p>
            <p className="text-sm text-gray-600 underline">{card.assigned}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditingCard(card);
              toggleModal("editCard");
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
    </div>
  );
};
