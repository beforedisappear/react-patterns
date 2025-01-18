import { Column } from "../../hooks/use-columns";
import { ModalLayout } from "./modal-layout";
import { ColumnForm } from "./column-form";
import { useModalContext } from "./modal-context";
import { useColumnForm } from "../hooks/use-column-form";

export function ColumnModal({
  updateColumn,
  createColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
}) {
  const { isColumnModalOpen, editingColumn, closeModal } = useModalContext();

  const { column, handleColumnField, handleSubmit, isEditColumn } =
    useColumnForm({
      editingColumn,
      updateColumn,
      createColumn,
      closeModal,
    });

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={isEditColumn ? "Edit Column" : "New Column"}
      onClose={closeModal}
    >
      <ColumnForm
        column={column}
        isEditColumn={isEditColumn}
        handleColumnField={handleColumnField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
