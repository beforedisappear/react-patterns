import { ColumnForm } from "../common/column-form";
import { ModalLayout } from "../common/modal-layout";
import { useEditColumnForm } from "./use-edit-column-form";
import { useModal } from "../common/use-modal";
import { globalEventEmitter } from "@/kernel/events";
import { useColumns } from "@/services/board";

export function EditColumnModal() {
  const {
    isEditColumnModalOpen,
    editingColumn,
    closeModal,
    openEditColumnModal,
  } = useModal();

  const { updateColumn } = useColumns({ shouldFetch: false });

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
