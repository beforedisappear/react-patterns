import { Column } from "../../hooks/types";
import { Modal } from "../../components/modal";
import { Button } from "../../components/button";
import ColumnForm from "../shared/column-form";
import { useColumnModalOpen } from "../shared/use-column-modal-open";
import { useAddColumnModal } from "./use-add-column-modal";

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
