import { useEffect, useState } from "react";

const CARDS_URL = "http://localhost:3001/cards";

export type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
};

export type CreatingCard = Omit<Card, "id" | "order">;

export function useCards({
  searchQuery,
  columnSearchQueries,
}: {
  searchQuery: string;
  columnSearchQueries: Record<string, string>;
}) {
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

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredColumnCards = filteredCards.filter((card) => {
    const query = columnSearchQueries[card.columnId || ""]
      ? columnSearchQueries[card.columnId || ""]
      : "";
    return (
      query === "" ||
      card.title.toLowerCase().includes(query.toLowerCase()) ||
      card.description.toLowerCase().includes(query.toLowerCase())
    );
  });

  const getColumnCards = (columnId: string) =>
    filteredColumnCards.filter((card) => card.columnId === columnId);

  const createOrderCardsInColumn = (cards: Card[], columnId: string | null) => {
    const cardsInColumn = cards.filter((card) => card.columnId === columnId);

    const cardsInColumnWithNewOrders = cardsInColumn.map((card, index) => ({
      ...card,
      order: index,
    }));
    return cardsInColumnWithNewOrders.sort((a, b) => a.order - b.order);
  };

  const createCard = async ({ columnId, title, description }: CreatingCard) => {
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

  const updateCard = async ({
    id,
    title,
    description,
    columnId,
    order,
  }: Card) => {
    try {
      const response = await fetch(`${CARDS_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, columnId, order }),
      });
      if (response.ok) {
        await fetchCards();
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
    cards: filteredColumnCards,
    editingCard,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    selectEditingCard: (card: Card | null) => setEditingCard(card),
    getColumnCards,
  };
}
