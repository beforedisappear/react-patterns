import { useEffect, useMemo, useState } from "react";
import { Card, TodoApi } from "../../../shared/api/todo-api.ts";
import { DialogContextProps } from "../../../shared/lib/dialog/model/types.ts";

export function useCard(props: DialogContextProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [isCardEditing, setIsCardEditing] = useState(false);
  const [createCardColumnId, setCreateCardColumnId] = useState("");
  const [cardSearchQuery, setCardSearchQuery] = useState("");

  useEffect(() => {
    fetchCards();
  }, []);

  const filteredCards = useMemo(() => {
    return cards.filter(
      (card) =>
        card.title.toLowerCase().includes(cardSearchQuery.toLowerCase()) ||
        card.description.toLowerCase().includes(cardSearchQuery.toLowerCase()),
    );
  }, [cardSearchQuery, cards]);

  const handleEditCard = async (card: Card) => {
    setIsCardEditing(true);
    const data = await props.openDialog({
      itemLabel: "card",
      mode: "Update",
      initialData: {
        name: card.title,
        ...card,
      },
    });
    await updateCard({
      ...data,
      title: data.name,
      columnId: data.columnId ?? null,
    } as Card);
    setIsCardEditing(false);
  };

  const handleAddCard = async (columnId: string) => {
    setCreateCardColumnId(columnId);
    const data = await props.openDialog({
      itemLabel: "card",
      mode: "Create",
      initialData: {
        name: "",
        columnId: columnId,
      },
    });
    await createCard(data.columnId!, data.name, data.description!);
    setCreateCardColumnId("");
  };

  const createCard = async (columnId: string, title: string, description: string) => {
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

  return {
    filteredCards,
    cardSearchQuery,
    setCardSearchQuery,
    updateCard,
    handleEditCard,
    handleAddCard,
    isCardEditing,
    createCardColumnId,
    cards,
    setCards,
    deleteCard,
  };
}
