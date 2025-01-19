import { useEffect, useState } from "react";
import { useCardsApi } from "./cards-api-context";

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
  const api = useCardsApi();

  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    const data = await api.fetchCards();
    const sortedData = [...data].sort((a, b) => a.order - b.order);
    const uniqueColumns = [
      ...new Set<string | null>(data.map((card) => card.columnId)),
    ];

    const newDataWithNewOrders = uniqueColumns.reduce((acc, columnId) => {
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

    await api.createCard(newCard);
    await fetchCards();
  };

  const updateCard = async ({
    id,
    title,
    description,
    columnId,
    order,
  }: Card) => {
    await api.updateCard({ id, title, description, columnId, order });
    await fetchCards();
  };

  const deleteCard = async (id: string) => {
    await api.deleteCard(id);
    await fetchCards();
  };

  async function moveCardsToUnassignedColumn(columnId: string) {
    const targetCards = cards.filter((card) => card.columnId === columnId);
    await Promise.all(
      targetCards.map((card) => api.updateCard({ ...card, columnId: null })),
    );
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

    await Promise.all(updatedCards.map(api.updateCard));
    await fetchCards();
  }

  return {
    cards: filteredColumnCards,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    getColumnCards,
  };
}
