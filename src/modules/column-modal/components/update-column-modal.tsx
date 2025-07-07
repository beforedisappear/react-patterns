import { Modal } from "@/shared/modal";
import ColumnForm from "../components/column-form";
import { useUpdateColumnModal } from "../hooks/use-update-column-modal";
import { Button } from "@/shared/button";
import { Column } from "@/interfaces/todolist";
import { useEvent } from "@/interfaces/event-emitter";
import { useColumnModal } from "./use-column-modal";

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

  useEvent("clickEditColumn", clickEditColumn);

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
