import { useState, useEffect } from "react";
import { Card, API_BASE_URL } from "../App";


export default function useCards({
    activeColumnId,
    setActiveColumnId
}: {
    activeColumnId: string | null;
    setActiveColumnId: (value: string | null) => void;
}) {
    const [cards, setCards] = useState<Card[]>([]);
    const [isCardModalOpen, setIsCardModalOpen] = useState(false);
    const [editingCard, setEditingCard] = useState<Card | null>(null);
    const [draggedCard, setDraggedCard] = useState<Card | null>(null);
    const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
    const [cardTitle, setCardTitle] = useState("");
    const [cardDescription, setCardDescription] = useState("");
    const [cardColumnId, setCardColumnId] = useState<string>("");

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

    const fetchCards = async () => {
        const response = await fetch(`${API_BASE_URL}/cards`);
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

        await fetch(`${API_BASE_URL}/cards`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newCard),
        });

        setCards([...cards, newCard]);
    };

    const updateCard = async (
        id: string,
        title: string,
        description: string,
        columnId: string | null,
        order: number,
    ) => {
        const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, columnId, order }),
        });
        const updatedCard = await response.json();
        setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
    };

    const deleteCard = async (id: string) => {
        await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
        setCards(cards.filter((card) => card.id !== id));
    };

    const handleCardDragStart = (e: React.DragEvent, card: Card) => {
        e.stopPropagation();
        setDraggedCard(card);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleCardDragOver = (
        e: React.DragEvent,

        cardId?: string,
    ) => {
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

        // Update the dragged card
        await updateCard(
            draggedCard.id,
            draggedCard.title,
            draggedCard.description,
            targetColumnId,
            newOrder,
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

        setDraggedCard(null);
        setDragOverCardId(null);
    };

    const handleSubmitCardModal = (e: React.FormEvent) => {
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
    }


    return {
        cards,
        isCardModalOpen,
        editingCard,
        draggedCard,
        dragOverCardId,
        cardTitle,
        cardDescription,
        cardColumnId,

        setCards,
        setIsCardModalOpen,
        setEditingCard,
        setDraggedCard,
        setDragOverCardId,
        setCardTitle,
        setCardDescription,
        setCardColumnId,

        fetchCards,
        createCard,
        updateCard,
        deleteCard,
        handleCardDragOver,
        handleCardDragStart,
        handleCardDrop,
        handleSubmitCardModal
    }
}
