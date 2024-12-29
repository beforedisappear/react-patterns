import { DragEvent } from "react";

import { Card, Column } from "../../domain.ts";

import { useDraggableCard } from "./use-draggable-card.ts";
import { useDraggableColumn } from "./use-draggable-column.ts";

export const useDraggableBoard = (
  {
    cards,
    setCards,
    columns,
    setColumns,
  }: {
    cards: Card[];
    setCards: (setCards: Card[]) => void;
    columns: Column[];
    setColumns: (columns: Column[]) => void;
  },
  {
    patchApiColumn,
    updateCard,
  }: {
    patchApiColumn: (
      columnId: string,
      updateColumnDto: { order: number },
    ) => Promise<unknown>;
    updateCard: (updateCardDto: {
      id: string;
      title: string;
      description: string;
      columnId: string | null;
      order: number;
      userId: string | null;
    }) => Promise<void>;
  },
) => {
  const {
    handleColumnDragEnd,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    dragOverColumnId,
  } = useDraggableColumn({ columns, setColumns }, { patchApiColumn });

  const {
    handleCardDragEnd,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
    dragOverCardId,
    draggedCard,
  } = useDraggableCard({ cards, setCards }, { updateCard });

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  const getDraggableColumnProps = (column: Column) => ({
    isDraggedOver: dragOverColumnId === column.id,
    onDragStart: (e: DragEvent) => handleColumnDragStart(e, column),
    onDragOver: (e: DragEvent) => handleColumnDragOver(e, column.id),
    onDrop: (e: DragEvent) => handleColumnDrop(e, column.id),
    onDragEnd: handleDragEnd,
  });

  const getDraggableColumnInnerProps = (
    column: Column,
    columnCards: unknown[],
  ) => ({
    isDraggedOverEmpty: !!draggedCard && columnCards.length === 0,

    onDragOver: (e: DragEvent) => handleCardDragOver(e, column.id),
    onDrop: (e: DragEvent) => handleCardDrop(e, column.id),
  });

  const getDraggableCardProps = (card: Card, column: Column) => ({
    onDragStart: (e: DragEvent) => handleCardDragStart(e, card),
    onDragOver: (e: DragEvent) => handleCardDragOver(e, card.id),
    onDrop: (e: DragEvent) => handleCardDrop(e, column.id, card.id),
    onDragEnd: handleDragEnd,
    isDragged: draggedCard?.id === card.id,
    isDraggedOver: dragOverCardId === card.id,
  });

  const getStartDraggableCardProps = (card: Card) => ({
    onDragStart: (e: DragEvent) => handleCardDragStart(e, card),
  });

  return {
    getDraggableColumnProps,
    getDraggableColumnInnerProps,
    getDraggableCardProps,
    getStartDraggableCardProps,
  };
};
