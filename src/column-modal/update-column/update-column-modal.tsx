import { useModalsContext } from "../../hooks/modals-context";
import { ColumnForm } from "../common/column-form";
import { ColumnModalView } from "../common/column-modal-view";
import { useUpdateColumnForm } from "./use-update-column-form";

export function UpdateColumnModal({
  updateColumn,
}: {
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
}) {
  const { editingColumn, isEditColumnModalOpen, closeEditColumnModal } =
    useModalsContext();

  const { formData, handleChange, formSubmit } = useUpdateColumnForm({
    editingColumn: editingColumn!,
    updateColumn,
    onSubmit: closeEditColumnModal,
  });

  if (!isEditColumnModalOpen) return null;

  return (
    <ColumnModalView
      title="Update Column"
      closeColumnModal={closeEditColumnModal}
    >
      <ColumnForm
        submitText="Update"
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeEditColumnModal}
      />
    </ColumnModalView>
  );
}
