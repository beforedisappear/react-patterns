import { CardType } from "@/kernel/types";

type DragAndDropProps = {
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
  state?: "dragging" | "dragover";
};


type Props = {
  card: CardType;
  columnId: string;
  dnd: DragAndDropProps;
  updateEditingCard: (value: CardType | null) => void;
  toggleCardModal: (value: boolean) => void;
  deleteCard: (id: string) => Promise<void>;
  cursor: React.ReactNode;
};

export const Card = ({
  card,
  dnd,
  updateEditingCard,
  toggleCardModal,
  deleteCard,
  cursor,
}: Props) => {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={dnd.onDragStart}
      onDragOver={dnd.onDragOver}
      onDrop={dnd.onDrop}
      onDragEnd={dnd.onDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        dnd.state === "dragging" ? "opacity-50" : ""
      } ${dnd.state ===  "dragover" ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {cursor}
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              updateEditingCard(card);
              toggleCardModal(true);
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
