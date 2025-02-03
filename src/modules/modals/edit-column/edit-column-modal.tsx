import { ColumnForm } from "../common/column-form";
// import { useModalContext } from "../common/modal-context";
import { ModalLayout } from "../common/modal-layout";
import { useEditColumnForm } from "./use-edit-column-form";
import { Column } from "../common/types";
import { useModal } from "../common/use-modal";
import { useEvent } from "@/interfaces/event-emitter";

export function EditColumnModal({
  updateColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
}) {
  // const { isEditColumnModalOpen, editingColumn, closeModal } =
  //   useModalContext();

  const {
    isEditColumnModalOpen,
    editingColumn,
    closeModal,
    openEditColumnModal,
  } = useModal();

  useEvent("openEditColumnModal", openEditColumnModal);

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
