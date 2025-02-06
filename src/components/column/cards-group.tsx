import * as React from "react";
import { Card, Column } from "../../App.tsx";

export function CardsGroup({
  column,
  draggedCard,
  handleCardDragOver,
  handleCardDrop,
  cards,
  setIsCardModalOpen,
  setActiveColumnId,
}: {
  cards: React.ReactNode;
  column: Column;
  draggedCard: Card | null;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDrop: (
    e: React.DragEvent,
    columnId: string,
    cardId?: string,
  ) => void;
  setIsCardModalOpen: (show: boolean) => void;
  setActiveColumnId: (columnId: string) => void;
}) {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => handleCardDragOver(e, column.id)}
      onDrop={(e) => handleCardDrop(e, column.id)}
    >
      {cards}
      {/*{getColumnCards(column.id).map((card) => (*/}
      {/*  <div*/}
      {/*    key={card.id}*/}
      {/*    draggable*/}
      {/*    onDragStart={(e) => handleCardDragStart(e, card)}*/}
      {/*    onDragOver={(e) => handleCardDragOver(e, card.id)}*/}
      {/*    onDrop={(e) => handleCardDrop(e, column.id, card.id)}*/}
      {/*    onDragEnd={handleDragEnd}*/}
      {/*    className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${*/}
      {/*      draggedCard?.id === card.id ? "opacity-50" : ""*/}
      {/*    } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}*/}
      {/*  >*/}
      {/*    <ColumnTask*/}
      {/*      card={card}*/}
      {/*      setIsCardModalOpen={setIsColumnModalOpen}*/}
      {/*      deleteCard={deleteCard}*/}
      {/*      setEditingCard={setEditingCard}*/}
      {/*    ></ColumnTask>*/}
      {/*  </div>*/}
      {/*))}*/}
      {/*<AddCard*/}
      {/*  setIsCardModalOpen={setIsCardModalOpen}*/}
      {/*  column={column}*/}
      {/*  setActiveColumnId={setActiveColumnId}*/}
      {/*></AddCard>*/}
      <button
        onClick={() => {
          setActiveColumnId(column.id);
          setIsCardModalOpen(true);
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
}
