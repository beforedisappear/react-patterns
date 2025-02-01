import { CardType } from "@/kernel/types";

type DragAndDropProps = {
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
  state?: "dragging" | "dragover";
};


type Props = {
  columnId: string;
  getColumnCards: (columnId: string) => CardType[];
  dnd: DragAndDropProps;
  renderCard: (card: CardType) => React.ReactNode;
  updateActiveColumnId: (value: string | null) => void;
  toggleCardModal: (value: boolean) => void;
};

export const CardList = ({
  columnId,
  getColumnCards,
  dnd,
  renderCard,
  updateActiveColumnId,
  toggleCardModal,
}: Props) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        dnd.state === "dragging" && getColumnCards(columnId).length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) =>{e.stopPropagation; dnd.onDragOver}}
      onDrop={(e) => {e.stopPropagation; dnd.onDrop}}
    >
      {getColumnCards(columnId).map((card) => renderCard(card))}
      <button
        onClick={() => {
          updateActiveColumnId(columnId);
          toggleCardModal(true);
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
};
