import { DragEvent } from "react";
import { Card, Column } from "../domain.ts";

type DraggableColumn = {
  dragOverColumnId: string | null;
  handleColumnDragStart: (e: DragEvent, column: Column) => void;
  handleColumnDrop: (e: DragEvent, targetColumnId: string) => void;
  handleColumnDragOver: (e: DragEvent, columnId: string) => void;
  handleColumnDragEnd: () => void;
};

type DraggableCard = {
  draggedCard: Card | null;
  dragOverCardId: string | null;
  handleCardDragStart: (e: DragEvent, card: Card) => void;
  handleCardDrop: (
    e: DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => void;
  handleCardDragOver: (e: DragEvent, cardId?: string) => void;
  handleCardDragEnd: () => void;
};

export const useDraggableBoard = (
  {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDrop,
    handleColumnDragOver,
    handleColumnDragEnd,
  }: DraggableColumn,
  {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragEnd,
  }: DraggableCard,
) => {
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
