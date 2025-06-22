import { useCallback, useEffect, useState } from "react";
import { Card } from "../../hooks/types";
import { useCardspiContext } from "../../hooks/cards-api-context";

export function useCards() {
  const [cards, setCards] = useState<Card[]>([]);
  const api = useCardspiContext();

  const fetchCards = useCallback(async () => {
    const data = await api.fetchCards();
    setCards(data);
  }, [api]);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  const createCard = async (card: Omit<Card, "id">) => {
    const newCard = { ...card, id: crypto.randomUUID() };

    try {
      await api.createCard(newCard);
      setCards([...cards, newCard]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteCard = async (cardId: string) => {
    await api.deleteCard(cardId);
    setCards(cards.filter((card) => card.id !== cardId));
  };

  const updateCard = async (card: Card) => {
    const updatedCard = await api.updateCard(card);

    setCards(
      cards.map((card) => (card.id === updatedCard.id ? updatedCard : card)),
    );
  };

  const moveCard = async ({
    targetCardId,
    targetColumnId,
    draggedCard,
  }: {
    targetCardId: string;
    targetColumnId: string;
    draggedCard: Card;
  }) => {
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
            .map((card) =>
              api.updateCard({
                columnId: card.columnId,
                description: card.description,
                id: card.id,
                title: card.title,
                order: card.order + 1,
              }),
            ),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard(
      {
        columnId: targetColumnId,
        description: draggedCard.description,
        id: draggedCard.id,
        title: draggedCard.title,
        order: newOrder,
      },
      // draggedCard.id,
      // draggedCard.title,
      // draggedCard.description,
      // targetColumnId,
      // newOrder,
    );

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
  };

  return { cards, createCard, deleteCard, updateCard, moveCard };
}
