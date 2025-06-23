import { ColumnForm } from "../common/column-form";
import { ColumnModalView } from "../common/column-modal-view";
import { useUpdateColumnForm } from "./use-update-column-form";
import { useColumnModal } from "../common/use-column-modal";
import { globalEventEmmiter } from "@/interfaces/events";

export function UpdateColumnModal({
  updateColumn,
}: {
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
}) {
  const { editingColumn, isEditModalOpen, openEditModal, closeEditModal } =
    useColumnModal();

  globalEventEmmiter.useEventEmmiter("editColumnModal", openEditModal);

  const { formData, handleChange, formSubmit } = useUpdateColumnForm({
    editingColumn: editingColumn!,
    updateColumn,
    onSubmit: closeEditModal,
  });

  if (!isEditModalOpen) return null;

  return (
    <ColumnModalView title="Update Column" closeColumnModal={closeEditModal}>
      <ColumnForm
        submitText="Update"
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeEditModal}
      />
    </ColumnModalView>
  );
}
