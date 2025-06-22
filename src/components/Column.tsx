import ColumnHeader from "./ColumnHeader.tsx";
import Search from "./Search.tsx";
import DragNDropWrapper from "./DragNDropWrapper.tsx";
import Card from "./Card.tsx";
import { ICard, IColumn } from "../App.tsx";
import { useState } from "react";
import { getFilteredCards, sortByOrder } from "../helper.ts";
import { useAppContext } from "../store/AppContext.ts";
import { ModalTypes } from "./modal/types.ts";
import { ModalType } from "./modal/consts.ts";

export default function Column(
  {
    column,
    cards,
    searchQuery,
    onDeleteCard,
    onEditCard,
    deleteColumn,
    onEditColumn,
    onCreatingCardModalOpen,
  }: {
    column: IColumn,
    deleteColumn: (id: string) => void,
    cards: ICard[],
    searchQuery: string
    onEditCard:  ({ card, column, columnId, modalType }: {
      card?: ICard
      column?: IColumn
      columnId?: string
      modalType: ModalTypes
    }) => void
    onDeleteCard: (id: string) => void
    onEditColumn: ({ card, column, columnId, modalType }: {
      card?: ICard
      column?: IColumn
      columnId?: string
      modalType: ModalTypes
    }) => void
    onCreatingCardModalOpen: ({ columnId, modalType }: { columnId: string, modalType: ModalTypes }) => void
  }) {
  const { dndStore } = useAppContext()

  const {
    handleCardDragStart, handleDragEnd, handleCardDragOver, handleColumnDragOver,
    handleColumnDrop, dragOverCardId, handleCardDrop, dragOverColumnId, handleColumnDragStart, draggedCard } = dndStore();

  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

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
      <ColumnHeader column={column} onDeleteColumn={deleteColumn} onEditColumn={onEditColumn} />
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
            onDragStart={(e) => handleCardDragStart(e, card)}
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
          onClick={() => onCreatingCardModalOpen({ columnId: column.id, modalType: ModalType.MODAL_ADD_CARD })}
          className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
        >
          + Add Card
        </button>
      </DragNDropWrapper>
    </DragNDropWrapper>
  )
}