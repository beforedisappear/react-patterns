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
    const data = await response.json();
    setCards(data);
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
    draggedCard: Card | null,
    targetCardId: string | null,
    targetColumnId: string | null,
  ) {
    if (!draggedCard) {
      return;
    }
    try {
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
                  card.id !== draggedCard?.id,
              )
              .map((card) =>
                updateCard(
                  card.id,
                  card.title,
                  card.description,
                  card.columnId,
                  card.order + 1,
                ),
              ),
          );
        } else {
          newOrder = targetCards.length;
        }
      } else {
        // When dropping in an empty column or at the end of a column
        newOrder = targetCards.length;
      }

      await updateCard(
        draggedCard.id,
        draggedCard.title,
        draggedCard.description,
        targetColumnId,
        newOrder,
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
