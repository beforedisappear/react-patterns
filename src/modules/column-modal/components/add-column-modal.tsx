import ColumnForm from "./column-form";
import { useAddColumnModal } from "../hooks/use-add-column-modal";
import { Button } from "@/shared/ui/Button";
import { Column, globalEventEmmiter } from "@/interfaces/todolist";
import { useColumnModal } from "./use-column-modal";
import { Modal } from "@/shared/ui/Modal";

export const AddColumnModal = ({
  addColumn,
}: {
  addColumn: (column: Column) => Promise<void>;
}) => {
  const { idOpenedColumnModal, closeColumnModal, clickAddColumn } =
    useColumnModal();

  const { columnFormData, handleAddColumn, handleChangeColumnTitle } =
    useAddColumnModal({ addColumn });
  globalEventEmmiter.useEvent("clickAddColumn", clickAddColumn);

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
