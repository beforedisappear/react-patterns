import { useEffect, useState } from "react";
import { ICard, IColumn } from "../App.tsx";

const useModals = (
  {
    createColumn,
    updateColumn,
    createCard,
    updateCard,
  }:
  {
    createColumn: (
     title: string,
    ) => Promise<void>;
    updateColumn: (
      id: string, title: string, order: number
    ) => Promise<void>;
    createCard: (
      columnId: string, title: string, description: string,
    ) => Promise<void>;
    updateCard: (
      id: string, title: string, description: string, columnId: string | null, order: number,
    ) => Promise<void>;
  }
) => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false)
  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null)
  const columnTitleState = useState("")
  const [columnTitle, setColumnTitle] = columnTitleState
  const [editingCard, setEditingCard] = useState<ICard | null>(null);
  const cardColumnIdState = useState<string>("");
  const [cardColumnId, setCardColumnId] = cardColumnIdState;
  const activeColumnIdState = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = activeColumnIdState;
  const cardTitleState = useState("");
  const [cardTitle, setCardTitle] = cardTitleState;
  const cardDescriptionState = useState("");
  const [cardDescription, setCardDescription] = cardDescriptionState;
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const submitColumn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order)
    } else {
      createColumn(columnTitle)
    }

    setIsColumnModalOpen(false)
    setEditingColumn(null)
    setColumnTitle("")
  };

  const submitCard = (e: React.FormEvent<HTMLFormElement>) => {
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

    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  const columnModalClose = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };
  const columnModalCancel = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };
  const cardModalClose = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const cardModalCancel = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const onEditingCardModalOpen = (card: ICard) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const onEditingColumnModalOpen = (column: IColumn) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  }

  const onCreatingCardModalOpen = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  }

  const onAddColumnModalOpen = () => {
    setIsColumnModalOpen(true);
  }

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

  return { isColumnModalOpen, isCardModalOpen, setIsColumnModalOpen, setEditingColumn, submitColumn,
    submitCard, columnModalClose, columnModalCancel, editingColumn, columnTitleState,
    cardModalCancel, cardModalClose, onCardModalOpen: onEditingCardModalOpen, setActiveColumnId, setIsCardModalOpen, cardColumnIdState, editingCard,
    cardTitleState, cardDescriptionState, onColumnModalOpen: onEditingColumnModalOpen,
    onCreatingCardModalOpen, onAddColumnModalOpen,
  }
}

export default useModals