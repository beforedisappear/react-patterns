interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  editingCard: Card | null;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
};

export const ModalCardHeader = ({
  editingCard,
  setIsCardModalOpen,
  setEditingCard,
  setActiveColumnId,
}: Props) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {editingCard ? "Edit Card" : "Add Card"}
      </h2>
      <button
        onClick={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
};
