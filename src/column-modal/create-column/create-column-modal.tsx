import { ColumnForm } from "../common/column-form";
import { useColumnModalContext } from "../common/column-modal-context";
import { ColumnModalView } from "../common/column-modal-view";
import { useCreateColumnForm } from "./use-create-column-form";

export function CreateColumnModal({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) {
  const { isColumnModalOpen, closeColumnModal } = useColumnModalContext();
  const { formData, handleChange, formSubmit } = useCreateColumnForm({
    createColumn,
    onSubmit: closeColumnModal,
  });

  if (!isColumnModalOpen) return null;

  return (
    <ColumnModalView title="Create Column" closeColumnModal={closeColumnModal}>
      <ColumnForm
        submitText={"Create"}
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeColumnModal}
      />
    </ColumnModalView>
  );
}
