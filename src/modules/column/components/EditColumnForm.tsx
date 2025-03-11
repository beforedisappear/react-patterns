import { Column } from "@/interfaces/Column";
import { useModalStore } from "../../../shared/ui/Modal/store";
import { ActionsForm } from "../../../components/ActionsForm";

export const EditColumnForm = ({
  editingColumn,
  updateColumn,
  columnTitle,
  setEditingColumn,
  setColumnTitle,
}: {
  editingColumn: Column;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  columnTitle: string;
  setEditingColumn: (column: Column | null) => void;
  setColumnTitle: (title: string) => void;
}) => {
  const { toggleModal } = useModalStore();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        updateColumn(editingColumn.id, columnTitle, editingColumn.order);

        toggleModal("editColumn");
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
      <ActionsForm
        onCancel={() => {
          toggleModal("editColumn");
          setEditingColumn(null);
        }}
        submitTitle="Update"
        cancelTitle="Cancel"
      />
    </form>
  );
};
