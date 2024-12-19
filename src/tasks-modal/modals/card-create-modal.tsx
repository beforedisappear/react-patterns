import { useState } from "react";
import { ColumnModalCardChange, Modal } from "../../components";
import { useTasksModalContext } from "../context/use-tasks-modal-context";

interface Props {
  title: string;
  columnId: string | null;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  onCancel: () => void;
}

export function CardCreateModal(props: Props) {
  const { title, columnId, createCard, onCancel } = props;
  const { isOpen, onToggleModal } = useTasksModalContext();
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");

  const onReset = () => {
    setCardTitle("");
    setCardDescription("");
  }

  const handleClose = () => {
    onCancel();
    onReset();
    onToggleModal({ isOpen: false, modal: "createCard" });
  };

  const handleSubmit = () => {
    if (columnId) {
      createCard(columnId, cardTitle, cardDescription);
      handleClose();
    }
  };

  return (
    <Modal isOpen={isOpen.createCard} title={title} onClose={handleClose}>
      <ColumnModalCardChange
        changeButtonText="Create"
        cardTitle={cardTitle}
        setCardTitle={setCardTitle}
        cardDescription={cardDescription}
        setCardDescription={setCardDescription}
        onSubmit={handleSubmit}
        onCancel={handleClose}
      />
    </Modal>
  );
}
