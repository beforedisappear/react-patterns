import { FC } from "react";

import { useStore } from "../../../shared/store";

import { Button } from "../../../shared/ui/button.tsx";
import { SearchInput } from "../../../shared/ui/search-input.tsx";
import { DragHandle } from "../../../shared/ui/drag-handle.tsx";
import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";

import {
  patchApiColumn,
  useDeleteCard,
  useDeleteColumn,
  useUpsertCard,
} from "../../../entities/board";

import { Card, Column } from "../domain.ts";

import { useBoardFilters } from "../model/use-board-filters.ts";
import { useDraggableColumn } from "../model/use-draggable-column.ts";
import { useDraggableCard } from "../model/use-draggable-card.ts";
import { useShowUnassigned } from "../model/use-show-unassigned.ts";

import { Layout } from "../ui/layout.tsx";
import {
  DraggableWrapper1,
  DraggableWrapper2,
} from "../ui/draggable-wrappers.tsx";
import { DraggableCardInner } from "../ui/draggable-card-inner.tsx";
import { UnassignedCardsColumn } from "../ui/unassigned-cards-column.tsx";

type BoardProps = {
  handleEditCardModalOpen: (card: Card) => () => void;
  handleAddCardModalOpen: (columnId: string) => () => void;
  onAddColumnModalOpen: () => void;
  handleEditColumnModalOpen: (column: Column) => () => void;
};

export const Board: FC<BoardProps> = ({
  handleEditCardModalOpen,
  handleAddCardModalOpen,
  onAddColumnModalOpen,
  handleEditColumnModalOpen,
}) => {
  const store = useStore();

  const { columns } = store;

  const { updateCard } = useUpsertCard(store);
  const { handleDeleteCard } = useDeleteCard(store);
  const { handleColumnDelete } = useDeleteColumn(store);

  const {
    setCardSearchQuery,
    cardSearchQuery,
    columnSearchQueries,
    setColumnSearchQueries,
    getColumnCards,
    filteredCards,
  } = useBoardFilters(store);

  const {
    dragOverColumnId,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    handleColumnDragEnd,
  } = useDraggableColumn(store, { patchApiColumn });

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragEnd,
  } = useDraggableCard(store, { updateCard });

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  const { showUnassigned, toggleShowUnassigned } = useShowUnassigned();

  return (
    <Layout
      actions={
        <>
          <Button onClick={onAddColumnModalOpen}>Add Column</Button>
          <Button
            onClick={toggleShowUnassigned}
            variant={showUnassigned ? "outline" : "secondary"}
          >
            {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
          </Button>
        </>
      }
      search={
        <SearchInput
          size={"md"}
          placeholder={"Search cards..."}
          value={cardSearchQuery}
          onChange={(e) => setCardSearchQuery(e.target.value)}
        />
      }
    >
      <>
        {sortByOrder(columns).map((column) => (
          <div
            key={column.id}
            draggable
            onDragStart={(e) => handleColumnDragStart(e, column)}
            onDragOver={(e) => handleColumnDragOver(e, column.id)}
            onDrop={(e) => handleColumnDrop(e, column.id)}
            onDragEnd={handleDragEnd}
            className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
              dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="cursor-grab active:cursor-grabbing">
                  <DragHandle />
                </div>
                <h2 className="text-lg font-semibold">{column.title}</h2>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleEditColumnModalOpen(column)}
                  variant={"flat-neutral"}
                >
                  Edit
                </Button>
                <Button
                  onClick={handleColumnDelete(column.id)}
                  variant={"flat-destructive"}
                >
                  Delete
                </Button>
              </div>
            </div>
            <div className="mb-4">
              <SearchInput
                size={"sm"}
                placeholder="Search in column..."
                value={columnSearchQueries[column.id] || ""}
                onChange={(e) =>
                  setColumnSearchQueries((prev) => ({
                    ...prev,
                    [column.id]: e.target.value,
                  }))
                }
              />
            </div>

            <div
              className={`space-y-2 min-h-[50px] ${
                draggedCard && getColumnCards(column.id).length === 0
                  ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                  : ""
              }`}
              onDragOver={(e) => handleCardDragOver(e, column.id)}
              onDrop={(e) => handleCardDrop(e, column.id)}
            >
              {getColumnCards(column.id).map((card) => (
                <DraggableWrapper1
                  key={card.id}
                  onDragStart={(e) => handleCardDragStart(e, card)}
                  onDragOver={(e) => handleCardDragOver(e, card.id)}
                  onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                  onDragEnd={handleDragEnd}
                  isDragged={draggedCard?.id === card.id}
                  isDraggedOver={dragOverCardId === card.id}
                >
                  <DraggableCardInner
                    onEdit={handleEditCardModalOpen(card)}
                    onDelete={handleDeleteCard(card.id)}
                    card={card}
                  />
                </DraggableWrapper1>
              ))}
              <Button
                onClick={handleAddCardModalOpen(column.id)}
                variant={"flat-neutral"}
                size={"sm"}
                className="w-full text-left mt-2"
              >
                + Add Card
              </Button>
            </div>
          </div>
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <UnassignedCardsColumn
            cards={filteredCards}
            columns={columns}
            renderCard={(card) => (
              <DraggableWrapper2
                onDragStart={(e) => handleCardDragStart(e, card)}
              >
                <DraggableCardInner
                  card={card}
                  onDelete={handleDeleteCard(card.id)}
                  onEdit={handleEditCardModalOpen(card)}
                />
              </DraggableWrapper2>
            )}
          />
        )}
      </>
    </Layout>
  );
};
