import { useEffect, useState } from "react";
import { Card } from "./use-cards";
import { Column } from "./use-columns";

export function useForm(
  openModal: (modal: string) => void,
  closeModal: (modal: string) => void,
  createColumn: (title: string) => void,
  updateColumn: (id: string, title: string, order: number) => void,
  createCard: (columnId: string, title: string, description: string) => void,
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void,
) {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);

  const editColumn = (column: Column) => {
    setEditingColumn(column);
    openModal("column");
  };
  const editCard = (card: Card) => {
    setEditingCard(card);
    openModal("card");
  };

  const openColumnModal = () => openModal("column");
  const openCardModal = (columnId: string) => {
    setActiveColumnId(columnId);
    openModal("card");
  };

  const closeColumnModal = () => {
    closeModal("column");
    setEditingColumn(null);
  };
  const closeCardModal = () => {
    closeModal("card");
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const columnFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }

    closeModal("column");
    setEditingColumn(null);
    setColumnTitle("");
  };
  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, cardTitle, cardDescription);
    }

    closeModal("card");
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  return {
    columnFormControls: {
      editingColumn,
      columnFormData: {
        columnTitle,
      },
      closeColumnModal,
      columnFormSubmit,
      openColumnModal,
      editColumn,
      handleChange: {
        setColumnTitle,
      },
    },
    cardFormControls: {
      editingCard,
      cardFormData: {
        cardTitle,
        cardDescription,
        cardColumnId,
      },
      closeCardModal,
      cardFormSubmit,
      editCard,
      openCardModal,
      handleChange: {
        setCardTitle,
        setCardDescription,
        setCardColumnId,
      },
    },
  };
}
