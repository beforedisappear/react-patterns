import { ColumnForm } from "../common/column-form";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { useAddColumnForm } from "./use-add-column-form";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function AddColumnModal({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) {
  const { isAddColumnModalOpen, closeModal, openAddColumnModal } = useModal();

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
