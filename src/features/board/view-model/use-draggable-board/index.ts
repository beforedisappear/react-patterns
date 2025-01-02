import { Card, Column } from "../../domain";

import {
  handleDrop,
  handleDragStart,
  handleDragOver,
} from "../../lib/drag-n-drop";

import { useDraggableCard } from "./use-draggable-card";
import { useDraggableColumn } from "./use-draggable-column";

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
    updateApiColumn,
    updateApiCard,
  }: {
    updateApiColumn: (updateColumnDto: {
      id: string;
      title: string;
      order: number;
    }) => Promise<unknown>;
    updateApiCard: (updateCardDto: {
      id: string;
      title: string;
      description: string;
      columnId: string | null;
      order: number;
      userId: string | null;
    }) => Promise<unknown>;
  },
) => {
  const {
    handleColumnDragEnd,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    dragOverColumnId,
  } = useDraggableColumn({ columns, setColumns }, { updateApiColumn });

  const {
    handleCardDragEnd,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
    dragOverCardId,
    draggedCard,
  } = useDraggableCard({ cards, setCards }, { updateApiCard });

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  const getDraggableColumnProps = ({ column }: { column: Column }) => ({
    onDragStart: handleDragStart(() => handleColumnDragStart({ column })),
    onDragOver: handleDragOver(() =>
      handleColumnDragOver({ columnId: column.id }),
    ),
    onDrop: handleDrop(() => handleColumnDrop({ targetColumnId: column.id })),
    onDragEnd: handleDragEnd,
    isDraggedOver: dragOverColumnId === column.id,
  });

  const getDraggableColumnInnerProps = (
    column: Column,
    columnCards: unknown[],
  ) => ({
    onDragOver: handleDragOver(() => handleCardDragOver({ cardId: null })),
    onDrop: handleDrop(() =>
      handleCardDrop({
        targetColumnId: column.id,
        targetCardId: null,
      }),
    ),
    isDraggedOverEmpty: !!draggedCard && columnCards.length === 0,
  });

  const getDraggableCardProps = ({
    card,
    column,
  }: {
    card: Card;
    column: Column;
  }) => ({
    onDragStart: handleDragStart(() => handleCardDragStart({ card })),
    onDragOver: handleDragOver(() => handleCardDragOver({ cardId: card.id })),
    onDrop: handleDrop(() =>
      handleCardDrop({
        targetColumnId: column.id,
        targetCardId: card.id,
      }),
    ),
    onDragEnd: handleDragEnd,
    isDragged: draggedCard?.id === card.id,
    isDraggedOver: dragOverCardId === card.id,
  });

  const getStartDraggableCardProps = ({ card }: { card: Card }) => ({
    onDragStart: handleDragStart(() => handleCardDragStart({ card })),
  });

  return {
    getDraggableColumnProps,
    getDraggableColumnInnerProps,
    getDraggableCardProps,
    getStartDraggableCardProps,
  };
};
