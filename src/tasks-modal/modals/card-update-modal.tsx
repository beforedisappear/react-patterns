import { useEffect, useState } from "react";
import { ColumnModalCardChange, Modal } from "../../components";
import { useTasksModalContext } from "../context/use-tasks-modal-context";
import { Card, Column } from "../../types";

interface Props {
  title: string;
  columns: Column[];
  editingCard: Card | null;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  onCancel: () => void;
}

export function CardUpdateModal(props: Props) {
  const { title, columns, editingCard, updateCard, onCancel } = props;
  const { isOpen, onToggleModal } = useTasksModalContext();
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState("");

  const onReset = () => {
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  const handleClose = () => {
    onCancel();
    onReset();
    onToggleModal({ isOpen: false, modal: "createCard" });
  };

  const handleSubmit = () => {
    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        cardColumnId,
        editingCard.order,
      );
      handleClose();
    }
  };

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId || "");
    }
  }, [editingCard]);

  return (
    <Modal isOpen={isOpen.updateCard} title={title} onClose={handleClose}>
      <ColumnModalCardChange
        changeButtonText="Update"
        cardTitle={cardTitle}
        setCardTitle={setCardTitle}
        cardDescription={cardDescription}
        setCardDescription={setCardDescription}
        cardColumnId={cardColumnId}
        setCardColumnId={setCardColumnId}
        columns={columns}
        onSubmit={handleSubmit}
        onCancel={handleClose}
      />
    </Modal>
  );
}
