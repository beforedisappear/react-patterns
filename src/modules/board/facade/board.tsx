import { FC } from "react";

import { useStore } from "../../../shared/store";

import { Button } from "../../../shared/ui/button.tsx";
import { SearchInput } from "../../../shared/ui/search-input.tsx";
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
import { useUnassignedToggler } from "../model/use-unassigned-toggler.ts";
import { useDraggableBoard } from "../model/use-draggable-board.ts";

import { BoardLayout } from "../ui/board-layout.tsx";
import {
  DraggableCardWrapper,
  StartDraggableCardWrapper,
} from "../ui/draggable-card-wrappers.tsx";
import { DraggableCardInner } from "../ui/draggable-card-inner.tsx";
import { StaticColumn } from "../ui/static-column.tsx";
import {
  DraggableColumn,
  DraggableColumnInner,
} from "../ui/draggable-column.tsx";
import { ToggleUnassignedButton } from "../ui/toggle-unassigned-button.tsx";
import { DeleteColumnButton, EditColumnButton } from "../ui/column-actions.tsx";
import { AddCardButton } from "../ui/add-card-button.tsx";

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

  const unassignedToggler = useUnassignedToggler();

  const draggableColumn = useDraggableColumn(store, { patchApiColumn });

  const draggableCard = useDraggableCard(store, { updateCard });

  const {
    getDraggableColumnProps,
    getDraggableColumnInnerProps,
    getDraggableCardProps,
    getStartDraggableCardProps,
  } = useDraggableBoard(draggableColumn, draggableCard);

  return (
    <BoardLayout
      actions={
        <>
          <Button onClick={onAddColumnModalOpen}>Add Column</Button>
          <ToggleUnassignedButton {...unassignedToggler} />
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
      {sortByOrder(columns).map((column) => (
        <DraggableColumn
          key={column.id}
          title={column.title}
          actions={
            <>
              <EditColumnButton onClick={handleEditColumnModalOpen(column)} />
              <DeleteColumnButton onClick={handleColumnDelete(column.id)} />
            </>
          }
          search={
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
          }
          {...getDraggableColumnProps(column)}
        >
          <DraggableColumnInner
            {...getDraggableColumnInnerProps(column, getColumnCards(column.id))}
          >
            {getColumnCards(column.id).map((card) => (
              <DraggableCardWrapper
                key={card.id}
                {...getDraggableCardProps(card, column)}
              >
                <DraggableCardInner
                  card={card}
                  onEdit={handleEditCardModalOpen(card)}
                  onDelete={handleDeleteCard(card.id)}
                />
              </DraggableCardWrapper>
            ))}
            <AddCardButton onClick={handleAddCardModalOpen(column.id)} />
          </DraggableColumnInner>
        </DraggableColumn>
      ))}

      {unassignedToggler.showUnassigned && (
        <StaticColumn title={"Unassigned Cards"}>
          {sortByOrder(
            filteredCards.filter(
              (card) =>
                card.columnId === null ||
                columns.every((col) => col.id !== card.columnId),
            ),
          ).map((card) => (
            <StartDraggableCardWrapper {...getStartDraggableCardProps(card)}>
              <DraggableCardInner
                card={card}
                onDelete={handleDeleteCard(card.id)}
                onEdit={handleEditCardModalOpen(card)}
              />
            </StartDraggableCardWrapper>
          ))}
        </StaticColumn>
      )}
    </BoardLayout>
  );
};
