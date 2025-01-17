import { Column } from "../../hooks/use-columns";
import { ModalLayout } from "./modal-layout";
import { ColumnForm } from "./column-form";
import { useModalContext } from "./modal-context";

export function ColumnModal({
  updateColumn,
  createColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
}) {
  const { isColumnModalOpen, editingColumn, isEditColumn, closeModal } =
    useModalContext();

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={isEditColumn ? "Edit Column" : "New Column"}
      onClose={closeModal}
    >
      <ColumnForm
        editingColumn={editingColumn}
        isEditColumn={isEditColumn}
        onUpdate={updateColumn}
        onCreate={createColumn}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
