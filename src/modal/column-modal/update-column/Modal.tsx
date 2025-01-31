import { useFormColumn } from "./use-form-column";
import { ModalTemplate } from "../../components/ModalTemplate";
import { ColumnForm } from "./ColumnForm";
import { useBoardModal } from "../../../hooks/board-modals-context";

export const Modal = ({
  updateColumn,
}: {
  updateColumn: (id: string, title: string, order: number) => void;
}) => {
  const context = useBoardModal();
  const { closeColumnModal, editingColumn, openedModalColumnId } = context;

  const { columnFormData, handleColumnSubmit, handleInputColumnChange } =
    useFormColumn({ editingColumn, updateColumn });

  const isOpen = openedModalColumnId === "update";
  if (!isOpen) return null;
  return (
    <>
      <ModalTemplate
        title={editingColumn ? "Edit Column" : "Add Column"}
        onClose={() => closeColumnModal()}
      >
        <ColumnForm
          formData={columnFormData}
          onInputChange={handleInputColumnChange}
          onSubmit={(e) => {
            handleColumnSubmit(e);
            closeColumnModal();
          }}
          onCancel={() => closeColumnModal()}
        />
      </ModalTemplate>
    </>
  );
};
