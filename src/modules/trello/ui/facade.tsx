import { Layout } from "./board/layout.tsx";
import { ColumnView } from "./column/column.tsx";
import { ColumnSearch } from "./column/column-search.tsx";
import { AdditionalsColumnActions } from "./column/additional-actions.tsx";
import { ColumnActions } from "./column/actions.tsx";
import { CardView } from "./card/card.tsx";
import { CardActions } from "./card/actions.tsx";
import { ColumnModal } from "./modals/column-modal.tsx";
import { CardModal } from "./modals/card-modal.tsx";
import { useEffect, useState } from "react";
import { Card, Column } from "../domain";
import { BoardActions } from "./board/board-actions.tsx";

export const API_BASE_URL = "http://localhost:3001";

export const Facade = () => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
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

  const deleteColumn = async (id: string) => {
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

  const handleColumnDragStart = (column: Column) => {
    setDraggedColumn(column);
  };

  const handleColumnDragOver = (columnId: string) => {
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (targetColumnId: string) => {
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

  const handleCardDragStart = (card: Card) => {
    setDraggedCard(card);
  };

  const handleCardDragOver = (cardId?: string) => {
    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
    }
  };

  const handleCardDrop = async (
    targetColumnId: string,
    targetCardId?: string,
  ) => {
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

  return (
    <Layout
      actions={
        <BoardActions
          onAddColumn={() => setIsColumnModalOpen(true)}
          isShowUnassigned={showUnassigned}
          onShowUnassigned={() => setShowUnassigned(!showUnassigned)}
          onChangeSearchQuery={setSearchQuery}
          searchQuery={searchQuery}
        />
      }
      columns={
        <>
          {sortedColumns.map((column) => (
            <ColumnView
              column={column}
              onColumnDrop={() => handleColumnDrop(column.id)}
              onColumnDragOver={() => handleColumnDragOver(column.id)}
              onColumnDragStart={() => handleColumnDragStart(column)}
              onDragEnd={handleDragEnd}
              isDraggedColumn={dragOverColumnId === column.id}
              renderSearch={(column) => (
                <ColumnSearch
                  column={column}
                  columnSearchQueries={columnSearchQueries}
                  setColumnSearchQueries={setColumnSearchQueries}
                />
              )}
              additionalActions={
                <AdditionalsColumnActions
                  onClickAdd={() => {
                    setActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
                />
              }
              actions={
                <ColumnActions
                  onEditColumn={() => {
                    setEditingColumn(column);
                    setIsColumnModalOpen(true);
                    setActiveColumnId(column.id);
                  }}
                  onDeleteColumn={() => deleteColumn(column.id)}
                />
              }
              cards={getColumnCards(column.id).map((card) => (
                <CardView
                  card={card}
                  onCardDragStart={() => handleCardDragStart(card)}
                  onCardDragOver={() => handleCardDragOver(card.id)}
                  onCardDrop={() => handleCardDrop(column.id, card.id)}
                  onDragEnd={handleDragEnd}
                  isDraggedCard={draggedCard?.id === card.id}
                  isDragOverCard={dragOverCardId === card.id}
                  actions={
                    <CardActions
                      onDeleteCard={() => deleteCard(card.id)}
                      onEdit={() => {
                        setEditingCard(card);
                        setIsCardModalOpen(true);
                      }}
                    />
                  }
                />
              ))}
            />
          ))}
          {/* TODO: add unassigned cards */}
          {/*{showUnassigned && (*/}
          {/*  <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">*/}
          {/*    <div className="flex justify-between items-center mb-4">*/}
          {/*      <h2 className="text-lg font-semibold">Unassigned Cards</h2>*/}
          {/*    </div>*/}
          {/*    <div className="space-y-2">*/}
          {/*      {sortByOrder(*/}
          {/*        filteredCards.filter(*/}
          {/*          (card) =>*/}
          {/*            card.columnId === null ||*/}
          {/*            columns.every((col) => col.id !== card.columnId),*/}
          {/*        ),*/}
          {/*      ).map((card) => (*/}
          {/*        <div*/}
          {/*          key={card.id}*/}
          {/*          draggable*/}
          {/*          onDragStart={(e) => handleCardDragStart(e, card)}*/}
          {/*          className="bg-gray-50 p-3 rounded border border-gray-200"*/}
          {/*        >*/}
          {/*          <div className="flex justify-between items-start">*/}
          {/*            <div className="flex gap-2">*/}
          {/*              <div className="cursor-grab active:cursor-grabbing mt-1">*/}
          {/*                <DragHandle />*/}
          {/*              </div>*/}
          {/*              <div>*/}
          {/*                <h3 className="font-medium">{card.title}</h3>*/}
          {/*                <p className="text-sm text-gray-600">*/}
          {/*                  {card.description}*/}
          {/*                </p>*/}
          {/*              </div>*/}
          {/*            </div>*/}
          {/*            <div className="flex gap-2">*/}
          {/*              <button*/}
          {/*                onClick={() => {*/}
          {/*                  setEditingCard(card);*/}
          {/*                  setIsCardModalOpen(true);*/}
          {/*                }}*/}
          {/*                className="text-gray-600 hover:text-gray-800 text-sm"*/}
          {/*              >*/}
          {/*                Edit*/}
          {/*              </button>*/}
          {/*              <button*/}
          {/*                onClick={() => deleteCard(card.id)}*/}
          {/*                className="text-red-600 hover:text-red-800 text-sm"*/}
          {/*              >*/}
          {/*                Delete*/}
          {/*              </button>*/}
          {/*            </div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*      ))}*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*)}*/}
        </>
      }
      modals={
        <>
          {isColumnModalOpen && (
            <ColumnModal
              editingColumn={editingColumn}
              setEditingColumn={setEditingColumn}
              setIsColumnModalOpen={setIsColumnModalOpen}
              columnTitle={columnTitle}
              setColumnTitle={setColumnTitle}
              createColumn={createColumn}
              updateColumn={updateColumn}
              deleteColumn={deleteColumn}
            />
          )}

          {isCardModalOpen && (
            <CardModal
              columns={columns}
              editingCard={editingCard}
              setEditingCard={setEditingCard}
              setIsCardModalOpen={setIsCardModalOpen}
              setActiveColumnId={setActiveColumnId}
              cardTitle={cardTitle}
              cardDescription={cardDescription}
              cardColumnId={cardColumnId}
              setCardTitle={setCardTitle}
              setCardDescription={setCardDescription}
              setCardColumnId={setCardColumnId}
              createCard={createCard}
              activeColumnId={activeColumnId}
              updateCard={updateCard}
            />
          )}
        </>
      }
    />
  );
};
