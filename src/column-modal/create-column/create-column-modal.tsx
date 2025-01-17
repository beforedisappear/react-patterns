import { ColumnForm } from "../common/column-form";
import { ColumnModalView } from "../common/column-modal-view";
import { useCreateColumnForm } from "./use-create-column-form";
import { useModalsContext } from "../../hooks/modals-context";

export function CreateColumnModal({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) {
  const { closeCreateColumnModal, isCreateColumnModalOpen } =
    useModalsContext();

  const { formData, handleChange, formSubmit } = useCreateColumnForm({
    createColumn,
    onSubmit: closeCreateColumnModal,
  });

  if (!isCreateColumnModalOpen) return null;

  return (
    <ColumnModalView
      title="Create Column"
      closeColumnModal={closeCreateColumnModal}
    >
      <ColumnForm
        submitText={"Create"}
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        onCancel={closeCreateColumnModal}
      />
    </ColumnModalView>
  );
}
