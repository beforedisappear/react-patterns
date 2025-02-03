import { useEvent } from "@/interfaces/event-emitter";
import { ColumnForm } from "../common/column-form";
// import { useModalContext } from "../common/modal-context";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { useAddColumnForm } from "./use-add-column-form";

export function AddColumnModal({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) {
  // const { isAddColumnModalOpen, closeModal } = useModalContext();

  const { isAddColumnModalOpen, closeModal, openAddColumnModal } = useModal();

  useEvent("openAddColumnModal", openAddColumnModal);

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
