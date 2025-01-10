import { ColumnForm } from "../common/column-form";
import { useColumnModalContext } from "../common/column-modal-context";
import { ColumnModalView } from "../common/column-modal-view";
import { useUpdateColumnForm } from "./use-update-column-form";

export function UpdateColumnModal({
  updateColumn,
}: {
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
}) {
  const { editingColumn, isColumnModalOpen, closeColumnModal } =
    useColumnModalContext();

  const { formData, handleChange, formSubmit } = useUpdateColumnForm({
    editingColumn: editingColumn!,
    updateColumn,
    onSubmit: closeColumnModal,
  });

  if (!isColumnModalOpen) return null;

  return (
    <ColumnModalView title="Update Column" closeColumnModal={closeColumnModal}>
      <ColumnForm
        submitText="Update"
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeColumnModal}
      />
    </ColumnModalView>
  );
}
