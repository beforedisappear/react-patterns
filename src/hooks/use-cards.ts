import { useEffect, useState } from "react";

const CARDS_URL = "http://localhost:3001/cards";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export function useCards() {
  const [cards, setCards] = useState<Card[]>([]);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    const response = await fetch(CARDS_URL);
    const data = (await response.json()) as Card[];
    const sortedData = [...data].sort((a, b) => a.order - b.order);
    const columns = [
      ...new Set<string | null>(data.map((card) => card.columnId)),
    ];

    const newDataWithNewOrders = columns.reduce((acc, columnId) => {
      return [...acc, ...createOrderCardsInColumn(sortedData, columnId)];
    }, [] as Card[]);

    setCards(newDataWithNewOrders);
  };

  const createOrderCardsInColumn = (cards: Card[], columnId: string | null) => {
    const cardsInColumn = cards.filter((card) => card.columnId === columnId);

    const cardsInColumnWithNewOrders = cardsInColumn.map((card, index) => ({
      ...card,
      order: index,
    }));
    return cardsInColumnWithNewOrders.sort((a, b) => a.order - b.order);
  };

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    try {
      const response = await fetch(CARDS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCard),
      });
      if (response.ok) {
        await fetchCards();
      }
    } catch (error) {
      console.error('Error "createCard', error);
    }
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    try {
      const response = await fetch(`${CARDS_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, columnId, order }),
      });
      if (response.ok) {
        // await fetchCards();
      }
    } catch (error) {
      console.error('Error "updateCard', error);
    }
  };

  const deleteCard = async (id: string) => {
    try {
      const response = await fetch(`${CARDS_URL}/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        await fetchCards();
      }
    } catch (error) {
      console.error('Error "deleteCard', error);
    }
  };

  async function moveCardsToUnassignedColumn(columnId: string) {
    const targetCards = cards.filter((card) => card.columnId === columnId);
    try {
      await Promise.all(
        targetCards.map((card) =>
          fetch(`${CARDS_URL}/${card.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ columnId: null }),
          }),
        ),
      );
    } catch (error) {
      console.error('Error "moveCardsToUnassignedColumn', error);
    }
  }

  async function moveCards(
    draggedCard: Card,
    targetCardId: string | null,
    targetColumnId: string,
  ) {
    const isTheSameColumns = draggedCard.columnId === targetColumnId;

    const draggedColumnCards = cards.filter(
      (card) => card.columnId === draggedCard.columnId,
    );

    const targetColumnCards = cards.filter(
      (card) => card.columnId === targetColumnId,
    );

    const draggedCardIndex = draggedColumnCards.findIndex(
      (card) => card.id === draggedCard.id,
    );

    let targetCardIndex = 0;

    if (targetCardId) {
      targetCardIndex = targetColumnCards.findIndex(
        (card) => card.id === targetCardId,
      );
    }

    draggedColumnCards.splice(draggedCardIndex, 1);

    if (isTheSameColumns) {
      targetColumnCards.splice(draggedCardIndex, 1);
    }

    targetColumnCards.splice(targetCardIndex, 0, draggedCard);

    const updatedDraggedCards = draggedColumnCards.map((card, index) => ({
      ...card,
      order: index,
    }));
    const updatedTargetCards = targetColumnCards.map((card, index) => ({
      ...card,
      columnId: targetColumnId,
      order: index,
    }));

    const updatedCards = [...updatedDraggedCards, ...updatedTargetCards];

    try {
      await Promise.all(
        updatedCards.map((card) =>
          fetch(`${CARDS_URL}/${card.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              columnId: card.columnId,
              order: card.order,
            }),
          }),
        ),
      );
      await fetchCards();
    } catch (error) {
      console.error('Error "moveCards', error);
    }
  }

  return {
    cards,
    editingCard,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    selectEditingCard: (card: Card | null) => setEditingCard(card),
  };
}
