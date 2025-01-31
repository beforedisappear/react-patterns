import { useFormColumn } from "./use-form-column";
import { ModalTemplate } from "../../components/ModalTemplate";
import { ColumnForm } from "./ColumnForm";
import { useBoardModal } from "../../../hooks/board-modals-context";

export const Modal = ({
  createColumn,
}: {
  createColumn: (title: string) => void;
}) => {
  const context = useBoardModal();

  const { closeColumnModal, openedModalColumnId } = context;

  const { columnFormData, handleColumnSubmit, handleInputColumnChange } =
    useFormColumn({ createColumn });

  const isOpen = openedModalColumnId === "create";
  if (!isOpen) return null;
  return (
    <ModalTemplate title={"Add Column"} onClose={() => closeColumnModal()}>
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
  );
};
