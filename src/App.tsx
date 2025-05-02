import { useState, useEffect } from "react";
import Column from "./components/Column.tsx";
import Search from "./components/Search.tsx";
import Card from "./components/Card.tsx";
import Modal from "./components/Modal.tsx";
import Header from "./components/Header.tsx";
import ColumnsWrapper from "./components/ColumnsWrapper.tsx";
import DragNDropWrapper from "./components/DragNDropWrapper.tsx";
import UnassignedColumnsList from "./components/UnassignedColumnsList.tsx";
import MainWrapper from "./components/MainWrapper.tsx";

export interface ICard {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface IColumn {
  id: string;
  title: string;
  order: number;
}

const API_BASE_URL = "http://localhost:3001";

export const DragHandle = () => (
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
  const [cards, setCards] = useState<ICard[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null);
  const [editingCard, setEditingCard] = useState<ICard | null>(null);
  const activeColumnIdState = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = activeColumnIdState
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [draggedColumn, setDraggedColumn] = useState<IColumn | null>(null);
  const [draggedCard, setDraggedCard] = useState<ICard | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
  const columnTitleState = useState("");
  const [columnTitle, setColumnTitle] = columnTitleState
  const cardTitleState = useState("");
  const [cardTitle, setCardTitle] = cardTitleState;
  const cardDescriptionState = useState("");
  const [cardDescription, setCardDescription] = cardDescriptionState;
  const cardColumnIdState = useState<string>("");
  const [cardColumnId, setCardColumnId] = cardColumnIdState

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

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const handleDeleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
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

  const handleDeleteCard = async (id: string) => {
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
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  const handleColumnDragStart = (e: React.DragEvent, column: IColumn) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    // Update all columns in the backend
    await Promise.all(
      updatedColumns.map((col) =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );
  };

  const handleCardDragStart = (e: React.DragEvent, card: ICard) => {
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

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  const handleEditColumn = (column: IColumn) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  }

  const handleEditCard = (card: ICard) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  }

  const handleCardModalClose = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  }

  const handleColumnModalClose = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  }

  const handleSubmitCard = (e: React.FormEvent<HTMLFormElement>) => {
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
  };

  const handleSubmitColumn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(
        editingColumn.id,
        columnTitle,
        editingColumn.order,
      );
    } else {
      createColumn(columnTitle);
    }

    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };

  const handleCardModalCancel = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  }

  const handleColumnModalCancel = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  }

  const handleColumnSearchQueries = (e:  React.ChangeEvent<HTMLInputElement>, id: string) =>
    setColumnSearchQueries((prev) => ({
      ...prev,
      [id]: e.target.value,
    }))

  const cardSearchClasses = "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
  const columnSearchClasses = "w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"

  return (
    <MainWrapper>
      <Header
        setIsColumnModalOpen={setIsColumnModalOpen}
        setShowUnassigned={setShowUnassigned}
        showUnassigned={showUnassigned}
        search={
          <Search
            onSearch={(e) => setSearchQuery(e.target.value)}
            id=""
            placeHolder="Search cards..."
            className={cardSearchClasses}
          />
        }
      />
      <ColumnsWrapper
        columns={
          sortedColumns.map((column) => (
            <DragNDropWrapper
              key={column.id}
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
            >
              <Column column={column} onDeleteColumn={handleDeleteColumn} onEditColumn={handleEditColumn} />
              <Search
                id={columnSearchQueries[column.id] }
                onSearch={handleColumnSearchQueries}
                placeHolder="Search in column..."
                className={columnSearchClasses}
              />
              <DragNDropWrapper
                onDragOver={(e) => handleCardDragOver(e, column.id)}
                onDrop={(e) => handleCardDrop(e, column.id)}
                className={`space-y-2 min-h-[50px] ${
                  draggedCard && getColumnCards(column.id).length === 0
                    ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                    : ""
                }`}
              >
                {getColumnCards(column.id).map((card) => (
                  <DragNDropWrapper
                    key={card.id}
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    onDragEnd={handleDragEnd}
                    className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                      draggedCard?.id === card.id ? "opacity-50" : ""
                    } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
                  >
                    <Card card={card} onDeleteCard={handleDeleteCard} onEditCard={handleEditCard} />
                  </DragNDropWrapper>
                ))}
                <button
                  onClick={() => {
                    setActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
                  className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                >
                  + Add Card
                </button>
              </DragNDropWrapper>
            </DragNDropWrapper>
          ))
        }
        unassignedColumns={
          showUnassigned && (
            <UnassignedColumnsList
              cards={
                sortByOrder(
                  filteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId),
                  ),
                ).map((card) => (
                  <DragNDropWrapper
                    key={card.id}
                    className="bg-gray-50 p-3 rounded border border-gray-200"
                    onDragStart={(e) => handleCardDragStart(e, card)}
                  >
                    <Card card={card} onDeleteCard={handleDeleteCard} onEditCard={handleEditCard} />
                  </DragNDropWrapper>
                ))
              }
            />
          )
        }
      />

      {/* Modals */}
      {isColumnModalOpen && (
        <Modal
          onModalClose={handleColumnModalClose}
          type={'Column'}
          onCancel={handleColumnModalCancel}
          onSubmitCard={handleSubmitColumn}
          editing={editingColumn}
          titleState={columnTitleState}
        />
      )}

      {isCardModalOpen && (
        <Modal
          cardColumnIdState={cardColumnIdState}
          columns={columns}
          onModalClose={handleCardModalClose}
          type={'Card'}
          onCancel={handleCardModalCancel}
          onSubmitCard={handleSubmitCard}
          editing={editingCard}
          titleState={cardTitleState}
          cardDescriptionState={cardDescriptionState}
        />
      )}
    </MainWrapper>
  );
}

export default App;
