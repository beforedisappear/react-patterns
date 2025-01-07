import { ColumnForm } from "./components/column-form";
import { useColumnModalContext } from "./components/column-modal-context";
import { ColumnModalView } from "./components/column-modal-view";
import { useColumnForm } from "./hooks/use-column-form";

export function ColumnModal({
  createColumn,
  updateColumn,
}: {
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}) {
  const { editingColumn, isColumnModalOpen, closeColumnModal } =
    useColumnModalContext();

  const { isEdit, formData, handleChange, formSubmit } = useColumnForm({
    editingColumn,
    closeColumnModal,
    createColumn,
    updateColumn,
  });

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <ColumnModalView isEdit={isEdit} closeColumnModal={closeColumnModal}>
      <ColumnForm
        isEdit={isEdit}
        formData={formData}
        formSubmit={formSubmit}
        handleChange={handleChange}
        closeColumnModal={closeColumnModal}
      />
    </ColumnModalView>
  );
}
