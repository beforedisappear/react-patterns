import ColumnHeader from "./ColumnHeader.tsx";
import Search from "./Search.tsx";
import DragNDropWrapper from "./DragNDropWrapper.tsx";
import Card from "./Card.tsx";
import { ICard, IColumn } from "../App.tsx";
import { useState } from "react";
import { getFilteredCards, handleCardDragStart, sortByOrder } from "../helper.ts";

const API_BASE_URL = "http://localhost:3001";

export default function Column(
  {
    column,
    columns,
    cards,
    setColumns,
    setEditingColumn,
    setIsColumnModalOpen,
    setCards,
    searchQuery,
    draggedCard,
    setDraggedCard,
    onDeleteCard,
    onEditCard,
    setActiveColumnId,
    setIsCardModalOpen
  }: {
    column: IColumn,
    columns: IColumn[],
    cards: ICard[],
    setColumns: (columns: IColumn[]) => void
    setEditingColumn: (column: IColumn) => void
    setIsColumnModalOpen: (isOpen: boolean) => void
    setCards: React.Dispatch<React.SetStateAction<ICard[]>>
    searchQuery: string
    draggedCard: ICard | null
    setDraggedCard:  React.Dispatch<React.SetStateAction<ICard | null>>
    onEditCard:  (card: ICard) => void
    onDeleteCard: (id: string) => void
    setActiveColumnId: (columnId: string) => void
    setIsCardModalOpen: (isOpen: boolean) => void
  }) {
  const [draggedColumn, setDraggedColumn] = useState<IColumn | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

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

  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      getFilteredCards(cards, searchQuery).filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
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

  const handleColumnSearchQueries = (e:  React.ChangeEvent<HTMLInputElement>) =>
    setColumnSearchQueries((prev) => ({
      ...prev,
      [column.id]: e.target.value,
    }))

  const columnSearchClasses = "w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"

  return (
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
      <ColumnHeader column={column} onDeleteColumn={handleDeleteColumn} onEditColumn={handleEditColumn} />
      <Search
        id={column.id || ""}
        onSearch={handleColumnSearchQueries}
        placeHolder="Search in column..."
        className={columnSearchClasses}
        columnSearchQueries={columnSearchQueries}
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
            onDragStart={(e) => handleCardDragStart(e, card, setDraggedCard)}
            onDragOver={(e) => handleCardDragOver(e, card.id)}
            onDrop={(e) => handleCardDrop(e, column.id, card.id)}
            onDragEnd={handleDragEnd}
            className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
              draggedCard?.id === card.id ? "opacity-50" : ""
            } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
          >
            <Card card={card} onDeleteCard={onDeleteCard} onEditCard={onEditCard} />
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
  )
}