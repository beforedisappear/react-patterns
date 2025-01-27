import { FC } from "react";
import { Column } from "../App";
import { useModal } from "../shared/modal/useModal";
import { Modal } from "../shared/modal/modal";

type TModalProps = {
  editingColumn: Column | null;
  setEditingColumn: (value: React.SetStateAction<Column | null>) => void;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
  setColumnTitle: (value: React.SetStateAction<string>) => void;
  columnTitle: string;
};

export const MODAL_COLUMN = "MODAL_COLUMN";

export const ColumnModal: FC<TModalProps> = ({
  editingColumn,
  setEditingColumn,
  updateColumn,
  createColumn,
  setColumnTitle,
  columnTitle,
}) => {
  const { closeModal } = useModal();

  return (
    <Modal id="MODAL_COLUMN">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              {editingColumn ? "Edit Column" : "Add Column"}
            </h2>
            <button
              onClick={() => {
                closeModal();
                setEditingColumn(null);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (editingColumn) {
                updateColumn(
                  editingColumn.id,
                  columnTitle,
                  editingColumn.order,
                );
              } else {
                createColumn(columnTitle);
              }

              closeModal();
              setEditingColumn(null);
              setColumnTitle("");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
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
                  closeModal();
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
        </div>
    </Modal>
  );
};
