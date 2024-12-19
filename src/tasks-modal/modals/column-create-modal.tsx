import { useState } from "react";
import { ColumnModalChange, Modal } from "../../components";
import { useTasksModalContext } from "../context/use-tasks-modal-context";

interface Props {
  title: string;
  createColumn: (title: string) => Promise<void>;
}

export function ColumnCreateModal(props: Props) {
  const { title, createColumn } = props;
  const { isOpen, onToggleModal } = useTasksModalContext();
  const [columnTitle, setColumnTitle] = useState("");

  const handleClose = () => {
    setColumnTitle("");
    onToggleModal({ isOpen: false, modal: "createColumn" });
  };

  const handleSubmit = () => {
    createColumn(columnTitle);
    handleClose();
  };

  return (
    <Modal isOpen={isOpen.createColumn} title={title} onClose={handleClose}>
      <ColumnModalChange
        columnTitle={columnTitle}
        changeButtonText="Create"
        setColumnTitle={setColumnTitle}
        onCancel={handleClose}
        onSubmit={handleSubmit}
      />
    </Modal>
  );
}
