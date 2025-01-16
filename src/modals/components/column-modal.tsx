import { Column } from "../../hooks/use-columns";
import { ModalLayout } from "./modal-layout";
import { ColumnForm } from "./column-form";
import { useContext } from "react";
import { modalContext } from "./modal-context";

export function ColumnModal({
  updateColumn,
  createColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
}) {
  const context = useContext(modalContext);

  if (!context) {
    throw new Error("useModalOpen must be used within a ModalProvider");
  }

  const { isColumnModalOpen, editingColumn, closeModal } = context;

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={editingColumn ? "Edit Column" : "New Column"}
      onClose={closeModal}
    >
      <ColumnForm
        editingColumn={editingColumn}
        onUpdate={updateColumn}
        onCreate={createColumn}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
