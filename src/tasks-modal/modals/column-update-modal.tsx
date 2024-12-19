import { useEffect, useState } from "react";
import { ColumnModalChange, Modal } from "../../components";
import { useTasksModalContext } from "../context/use-tasks-modal-context";
import { Column } from "../../types";

interface Props {
  column: Column | null;
  onClose: () => void;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
}

export function ColumnUpdateModal(props: Props) {
  const { column, onClose, updateColumn } = props;
  const { isOpen, onToggleModal } = useTasksModalContext();
  const [columnTitle, setColumnTitle] = useState<string>("");

  const handleClose = () => {
    onToggleModal({ isOpen: false, modal: "updateColumn" });
    setColumnTitle("");
    onClose();
  }

  const handleSubmit = () => {
    if (column && columnTitle) {
      updateColumn(column.id, columnTitle, column.order);
      handleClose();
    }
  };

  useEffect(() => {
    if (column) {
      setColumnTitle(column.title);
    }
  }, [column]);

  return (
    <Modal isOpen={isOpen.updateColumn} title={column?.title || "Update Column"} onClose={handleClose}>
      <ColumnModalChange
        columnTitle={columnTitle}
        changeButtonText="Update"
        setColumnTitle={setColumnTitle}
        onCancel={handleClose}
        onSubmit={handleSubmit}
      />
    </Modal>
  );
}
