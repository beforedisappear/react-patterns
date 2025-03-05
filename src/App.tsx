import { useState, useEffect } from "react";
import { Header } from "./components/header";
import { Column } from "./components/column";
import { UnassignedCards } from "./components/unassigned-cards";
import { AddCardModal } from "./components/add-card";
import { AddColumnModal } from "./components/add-column-modal";
import { Search } from "./components/search";
import { ColumnHeader } from "./components/column-header";
import { ColumnCard } from "./components/column-card";
import { FormEditCard } from "./components/form-edit-card";
import { FormAddColumn } from "./components/form-add-column";

import { IColumn } from "./types/column";
import { API_BASE_URL } from "./api/base-url";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

const DragHandle = () => (
  <svg
    className="w-4 h-4 text-gray-400 cursor-move"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

function App() {
  const [columns, setColumns] = useState<IColumn[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  const [draggedCard, setDraggedCard] = useState<Card | null>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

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

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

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

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(columns);

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  // column,

  // renderColumnHeader,
  // renderColumnCard,
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          setIsColumnModalOpen={setIsColumnModalOpen}
          showUnassigned={showUnassigned}
          setShowUnassigned={setShowUnassigned}
          renderSearch={() => (
            <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          )}
        />

        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <Column
              key={column.id}
              column={column}
              draggedCard={draggedCard}
              setDraggedCard={setDraggedCard}
              setActiveColumnId={setActiveColumnId}
              setIsCardModalOpen={setIsCardModalOpen}
              columns={columns}
              setColumns={setColumns}
              sortByOrder={sortByOrder}
              cards={cards}
              setCards={setCards}
              updateCard={updateCard}
              filteredCards={filteredCards}
              renderColumnHeader={(
                columnSearchQueries,
                setColumnSearchQueries,
                deleteColumn,
              ) => (
                <ColumnHeader
                  column={column}
                  setEditingColumn={setEditingColumn}
                  setIsColumnModalOpen={setIsColumnModalOpen}
                  deleteColumn={deleteColumn}
                  columnSearchQueries={columnSearchQueries}
                  DragHandleIcon={<DragHandle />}
                  setColumnSearchQueries={setColumnSearchQueries}
                />
              )}
              renderColumnCard={(
                handleCardDragOver,
                handleCardDrop,
                // draggedCard, todo: оставил state в app так как нужна и в другом компоненте вне Column
                handleDragEnd,
                dragOverCardId,
                getColumnCards,
              ) =>
                getColumnCards(column.id).map((card) => (
                  <ColumnCard
                    key={card.id}
                    card={card}
                    handleCardDragStart={handleCardDragStart}
                    handleCardDragOver={handleCardDragOver}
                    handleCardDrop={handleCardDrop}
                    draggedCard={draggedCard}
                    handleDragEnd={handleDragEnd}
                    dragOverCardId={dragOverCardId}
                    DragHandleIcon={<DragHandle />}
                    setEditingCard={setEditingCard}
                    setIsCardModalOpen={setIsCardModalOpen}
                    deleteCard={deleteCard}
                    column={column}
                  />
                ))
              }
            />
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <UnassignedCards
              sortByOrder={sortByOrder}
              filteredCards={filteredCards}
              handleCardDragStart={handleCardDragStart}
              DragHandle={<DragHandle />}
              setEditingCard={setEditingCard}
              setIsCardModalOpen={setIsCardModalOpen}
              deleteCard={deleteCard}
              columns={columns}
            />
          )}
        </div>

        {/* Modals */}
        {isColumnModalOpen && (
          <AddColumnModal
            editingColumn={editingColumn}
            setIsColumnModalOpen={setIsColumnModalOpen}
            setEditingColumn={setEditingColumn}
            setColumns={setColumns}
            columns={columns}
            renderFormAddColumn={(updateColumn, createColumn) => (
              <FormAddColumn
                updateColumn={updateColumn}
                createColumn={createColumn}
                columnTitle={columnTitle}
                setColumnTitle={setColumnTitle}
                editingColumn={editingColumn}
                setIsColumnModalOpen={setIsColumnModalOpen}
                setEditingColumn={setEditingColumn}
              />
            )}
          />
        )}

        {isCardModalOpen && (
          <AddCardModal
            renderFormEditCard={() => (
              <FormEditCard
                cardColumnId={cardColumnId}
                activeColumnId={activeColumnId}
                updateCard={updateCard}
                cardTitle={cardTitle}
                createCard={createCard}
                setCardDescription={setCardDescription}
                setCardTitle={setCardTitle}
                cardDescription={cardDescription}
                columns={columns}
                setCardColumnId={setCardColumnId}
                setIsCardModalOpen={setIsCardModalOpen}
                editingCard={editingCard}
                setEditingCard={setEditingCard}
                setActiveColumnId={setActiveColumnId}
              />
            )}
            editingCard
            setIsCardModalOpen
            setEditingCard
            setActiveColumnId
          />
        )}
      </div>
    </div>
  );
}

export default App;
