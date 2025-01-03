interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  editingColumn: Column | null;
  setIsColumnModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEditingColumn: React.Dispatch<React.SetStateAction<Column | null>>;
};

export const ModalColumnHeader = ({
  editingColumn,
  setIsColumnModalOpen,
  setEditingColumn,
}: Props) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {editingColumn ? "Edit Column" : "Add Column"}
      </h2>
      <button
        onClick={() => {
          setIsColumnModalOpen(false);
          setEditingColumn(null);
        }}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
};
