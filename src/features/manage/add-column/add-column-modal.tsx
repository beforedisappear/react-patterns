import { ColumnForm } from "../common/column-form";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { useAddColumnForm } from "./use-add-column-form";
import { globalEventEmitter } from "@/kernel/events";
import { useColumns } from "@/services/board";

export function AddColumnModal() {
  const { isAddColumnModalOpen, closeModal, openAddColumnModal } = useModal();
  const { createColumn } = useColumns({ shouldFetch: false });

  globalEventEmitter.useEvent("openAddColumnModal", openAddColumnModal);

  const { column, handleColumnField, handleSubmit } = useAddColumnForm({
    createColumn,
    closeModal,
  });
  if (!isAddColumnModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="New Column" onClose={closeModal}>
      <ColumnForm
        column={column}
        handleColumnField={handleColumnField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Add Column"
      />
    </ModalLayout>
  );
}
