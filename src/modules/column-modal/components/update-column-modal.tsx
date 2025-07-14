import ColumnForm from "../components/column-form";
import { useUpdateColumnModal } from "../hooks/use-update-column-modal";
import { Button } from "@/shared/ui/Button";
import { Column, globalEventEmmiter } from "@/interfaces/todolist";
import { useColumnModal } from "./use-column-modal";
import { Modal } from "@/shared/ui/Modal";

export const UpdateColumnModal = ({
  updateColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
}) => {
  const {
    selectedColumn,
    clickEditColumn,
    idOpenedColumnModal,
    closeColumnModal,
  } = useColumnModal();

  const { columnFormData, handleChangeColumnTitle, handleUpdateColumn } =
    useUpdateColumnModal({ updateColumn, selectedColumn });

 globalEventEmmiter.useEvent("clickEditColumn", clickEditColumn);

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
