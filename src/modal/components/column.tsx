import { useColumnForm } from "../hooks";
import { useColumnModalContext } from "./modal-context";
import { Modal } from "./modal";
import { ButtonBlue, ButtonGray } from "../../components/button";

export function ColumnModal({ createColumn, updateColumn }: ColumnModalProps) {
  const {
    isColumnModalOpen,
    columnEdit,
    setIsColumnModalOpen,
    closeColumnModal,
  } = useColumnModalContext();
  const { editingColumn, columnTitle } = columnEdit;

  const { onSubmitColumn, changeColumnTitle } = useColumnForm({
    setIsColumnModalOpen,
    columnEdit,
  });

  if (!isColumnModalOpen) return null;

  return (
    <Modal
      header={editingColumn ? "Edit Column" : "Add Column"}
      onClose={closeColumnModal}
      onSubmit={(e) => {
        e.preventDefault();

        onSubmitColumn(updateColumn, createColumn);
      }}
      body={
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={columnTitle}
            onChange={changeColumnTitle}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            required
            autoFocus
          />
        </div>
      }
      actionButtons={
        <>
          <ButtonGray onClick={closeColumnModal}>Cancel</ButtonGray>

          <ButtonBlue size="medium" type="submit">
            {editingColumn ? "Update" : "Create"}
          </ButtonBlue>
        </>
      }
    />
  );
}

export type ColumnModalProps = {
  createColumn: (title: string) => Promise<void>;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
};
