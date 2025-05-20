import { Button } from "../components/button";
import ColumnForm from "../components/column-form";
import { Modal } from "../components/modal";
import { Column } from "../hooks/types";
import { useColumnForm } from "./hooks/use-column-form";
import { useColumnModalOpen } from "./hooks/use-column-modal-open";

export const ColumnModal = ({
  addColumn,
  updateColumn,
}: {
  addColumn: (column: Column) => Promise<void>;
  updateColumn: (column: Column) => Promise<void>;
}) => {
  const { selectedColumn, isEditingColumn, closeColumnModal } =
    useColumnModalOpen();
  const {
    columnFormData,
    handleChangeColumnTitle,
    handleAddColumn,
    handleUpdateColumn,
  } = useColumnForm({ selectedColumn, addColumn, updateColumn });

  return (
    <Modal
      isOpen={!!selectedColumn}
      title={isEditingColumn ? "Edit  column" : "Add column"}
      onClose={closeColumnModal}
      footer={
        <>
          <Button variant="gray-outlined" onClick={closeColumnModal}>
            Cancel
          </Button>
          <Button form="columnForm" type="submit" variant="blue-outlined">
            {isEditingColumn ? "Update" : "Create"}
          </Button>
        </>
      }
    >
      <ColumnForm
        columnTitle={columnFormData?.title || ""}
        onChangeColumnTitle={handleChangeColumnTitle}
        formId="columnForm"
        onSubmit={() => {
          if (isEditingColumn) {
            handleUpdateColumn();
          } else {
            handleAddColumn();
          }

          closeColumnModal();
        }}
      />
    </Modal>
  );
};
