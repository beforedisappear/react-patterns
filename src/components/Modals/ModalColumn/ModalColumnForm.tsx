interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  editingColumn: Column | null;
  setIsColumnModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEditingColumn: React.Dispatch<React.SetStateAction<Column | null>>;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
  setColumnTitle: React.Dispatch<React.SetStateAction<string>>;
  columnTitle: string;
};

export const ModalColumnForm = ({
  editingColumn,
  setIsColumnModalOpen,
  setEditingColumn,
  updateColumn,
  createColumn,
  columnTitle,
  setColumnTitle,
}: Props) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (editingColumn) {
          updateColumn(editingColumn.id, columnTitle, editingColumn.order);
        } else {
          createColumn(columnTitle);
        }

        setIsColumnModalOpen(false);
        setEditingColumn(null);
        setColumnTitle("");
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={columnTitle}
          onChange={(e) => setColumnTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setIsColumnModalOpen(false);
            setEditingColumn(null);
          }}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          {editingColumn ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
};
