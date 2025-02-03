import { ColumnForm } from "../common/column-form";
import { ModalLayout } from "../common/modal-layout";
import { useEditColumnForm } from "./use-edit-column-form";
import { Column } from "../common/types";
import { useModal } from "../common/use-modal";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function EditColumnModal({
  updateColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
}) {
  const {
    isEditColumnModalOpen,
    editingColumn,
    closeModal,
    openEditColumnModal,
  } = useModal();

  globalEventEmitter.useEvent("openEditColumnModal", openEditColumnModal);

  const { column, handleColumnField, handleSubmit } = useEditColumnForm({
    editingColumn,
    updateColumn,
    closeModal,
  });

  if (!isEditColumnModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="Edit Column" onClose={closeModal}>
      <ColumnForm
        column={column}
        handleColumnField={handleColumnField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Edit Column"
      />
    </ModalLayout>
  );
}
