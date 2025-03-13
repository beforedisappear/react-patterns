import { useEffect, useState } from "react";
import { Card } from "../types/Card";
import { useCardsApi } from "../provider/CardsApiContext";

export function useCards({
  activeColumnId,
}: {
  activeColumnId?: string | null;
}) {
  const [cards, setCards] = useState<Card[]>([]);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const api = useCardsApi();

  const handleFetchCards = async () => {
    const data = await api.fetchCards();
    setCards(data);
  };

  const handleCreateCard = async (
    columnId: string,
    title: string,
    description: string,
    assigned: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      assigned,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await api.createCard(newCard);

    setCards([...cards, newCard]);
  };

  const handleUpdateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    assigned: string,
  ) => {
    const updatedCard = await api.updateCard(
      id,
      title,
      columnId,
      order,
      description,
      assigned,
    );

    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const handleDeleteCard = async (id: string) => {
    await api.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    handleFetchCards();
  }, []);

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
    cards,
    setCards,
    createCard: handleCreateCard,
    updateCard: handleUpdateCard,
    deleteCard: handleDeleteCard,
    editingCard,
    setEditingCard,
    cardDescription,
    cardTitle,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    filteredCards,
    setSearchQuery,
    searchQuery,
  };
}
