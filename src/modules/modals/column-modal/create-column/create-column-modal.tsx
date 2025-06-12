import { useGlobalEventEmmiter } from "@/interfaces/event-emmiter";
import { ColumnForm } from "../common/column-form";
import { ColumnModalView } from "../common/column-modal-view";
import { useColumnModal } from "../common/use-column-modal";
import { useCreateColumnForm } from "./use-create-column-form";

export function CreateColumnModal({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) {
  const { isCreateModalOpen, openCreateModal, closeCreateModal } =
    useColumnModal();

  useGlobalEventEmmiter("createColumnModal", openCreateModal);

  const { formData, handleChange, formSubmit } = useCreateColumnForm({
    createColumn,
    onSubmit: closeCreateModal,
  });

  if (!isCreateModalOpen) return null;

  return (
    <ColumnModalView title="Create Column" closeColumnModal={closeCreateModal}>
      <ColumnForm
        submitText={"Create"}
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeCreateModal}
      />
    </ColumnModalView>
  );
}
