import ColumnForm from "./column-form";
import { useColumnModalOpen } from "./use-column-modal-open";
import { useAddColumnModal } from "../hooks/use-add-column-modal";
import { Modal } from "@/shared/modal";
import { Button } from "@/shared/button";
import { Column } from "@/interfaces/todolist";

export const AddColumnModal = ({
  addColumn,
}: {
  addColumn: (column: Column) => Promise<void>;
}) => {
  const { idOpenedColumnModal, closeColumnModal } = useColumnModalOpen();

  const { columnFormData, handleAddColumn, handleChangeColumnTitle } =
    useAddColumnModal({ addColumn });

  return (
    <Modal
      isOpen={idOpenedColumnModal === "add-column"}
      title={"Add column"}
      onClose={closeColumnModal}
      footer={
        <>
          <Button variant="gray-outlined" onClick={closeColumnModal}>
            Cancel
          </Button>
          <Button form="columnForm" type="submit" variant="blue-outlined">
            Create
          </Button>
        </>
      }
    >
      <ColumnForm
        columnTitle={columnFormData?.title || ""}
        onChangeColumnTitle={handleChangeColumnTitle}
        formId="columnForm"
        onSubmit={() => {
          handleAddColumn();
          closeColumnModal();
        }}
      />
    </Modal>
  );
};
