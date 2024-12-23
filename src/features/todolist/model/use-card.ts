import { useEffect, useState } from "react";
import { Card, TodoApi } from "../../../shared/api/todo-api.ts";

export function useCard() {
  const [cards, setCards] = useState<Card[]>([]);
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard: Card = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };
    const res = await TodoApi.createCard(newCard);
    setCards([...cards, newCard]);
    return res;
  };

  const handleCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      await updateCard({
        id: editingCard.id,
        title: cardTitle,
        description: cardDescription,
        columnId: columnId === "" ? null : columnId,
        order: editingCard.order,
      });
    } else {
      if (!columnId) {
        return;
      }
      await createCard(columnId, cardTitle, cardDescription);
    }

    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  const updateCard = async (data: Card) => {
    const updatedCard = await TodoApi.updateCard(data);
    setCards(cards.map((card) => (card.id === data.id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await TodoApi.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  const fetchCards = async () => {
    const data = await TodoApi.fetchCards();
    setCards(data);
  };

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (e: React.DragEvent, cardId?: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = "move";
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    // If dropping on the same card, do nothing
    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    // If dropping in the same column and position, do nothing
    if (
      targetColumnId === draggedCard.columnId &&
      targetCardId === draggedCard.id
    ) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.filter(
      (card) => card.columnId === targetColumnId,
    );
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        // Update orders of other cards in the column
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id,
            )
            .map((card) => updateCard({ ...card, order: card.order + 1 })),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    const newCardData: Card = {
      id: draggedCard.id,
      title: draggedCard.title,
      description: draggedCard.description,
      columnId: targetColumnId,
      order: newOrder,
    };

    // Update the dragged card
    await updateCard(newCardData);

    // Update local state
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return { ...card, columnId: targetColumnId, order: newOrder };
        }
        if (
          card.columnId === targetColumnId &&
          card.order >= newOrder &&
          card.id !== draggedCard.id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
      return updatedCards;
    });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleCloseCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const handleStartAddCard = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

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

  return {
    handleEditCard,
    fetchCards,
    cards,
    setCards,
    cardTitle,
    cardDescription,
    cardColumnId,
    editingCard,
    isCardModalOpen,
    deleteCard,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    handleCloseCardModal,
    handleStartAddCard,
    //drag
    draggedCard,
    dragOverCardId,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragStart,
    setDraggedCard,
    setDragOverCardId,
    handleCardSubmit,
  };
}
