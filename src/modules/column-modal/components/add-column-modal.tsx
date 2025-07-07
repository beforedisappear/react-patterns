import ColumnForm from "./column-form";
import { useAddColumnModal } from "../hooks/use-add-column-modal";
import { Modal } from "@/shared/modal";
import { Button } from "@/shared/button";
import { Column } from "@/interfaces/todolist";
import { useColumnModal } from "./use-column-modal";
import { useEvent } from "@/interfaces/event-emitter";

export const AddColumnModal = ({
  addColumn,
}: {
  addColumn: (column: Column) => Promise<void>;
}) => {
  const { idOpenedColumnModal, closeColumnModal, clickAddColumn } =
    useColumnModal();

  const { columnFormData, handleAddColumn, handleChangeColumnTitle } =
    useAddColumnModal({ addColumn });
  useEvent("clickAddColumn", clickAddColumn);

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
