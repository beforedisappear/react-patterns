import { Column } from "../../hooks/types";
import { Modal } from "../../components/modal";
import { Button } from "../../components/button";
import ColumnForm from "../shared/column-form";
import { useColumnModalOpen } from "../shared/use-column-modal-open";
import { useUpdateColumnModal } from "./use-update-column-modal";

export const UpdateColumnModal = ({
  updateColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
}) => {
  const { idOpenedColumnModal, closeColumnModal, selectedColumn } =
    useColumnModalOpen();
  const { columnFormData, handleChangeColumnTitle, handleUpdateColumn } =
    useUpdateColumnModal({ updateColumn, selectedColumn });

  return (
    <Modal
      isOpen={idOpenedColumnModal === "update-column"}
      title={"Update column"}
      onClose={closeColumnModal}
      footer={
        <>
          <Button variant="gray-outlined" onClick={closeColumnModal}>
            Cancel
          </Button>
          <Button form="columnForm" type="submit" variant="blue-outlined">
            Update
          </Button>
        </>
      }
    >
      <ColumnForm
        columnTitle={columnFormData?.title || ""}
        onChangeColumnTitle={handleChangeColumnTitle}
        formId="columnForm"
        onSubmit={() => {
          handleUpdateColumn();
          closeColumnModal();
        }}
      />
    </Modal>
  );
};
