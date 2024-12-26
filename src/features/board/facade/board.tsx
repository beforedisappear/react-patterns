import { FC } from "react";

import { Button } from "@/shared/ui/button.tsx";

import { patchApiColumn } from "@/kernel/api.ts";

import {
  getSortableBoardColumns,
  getUnassignedCards,
  useBoardStoreCards,
  useBoardStoreColumns,
  useDeleteCard,
  useDeleteColumn,
  useSetBoardCards,
  useSetBoardColumns,
  useUpsertCard,
} from "@/entities/board";

import { Card, Column } from "../domain.ts";

import { useDraggableColumn } from "../model/use-draggable-column.ts";
import { useDraggableCard } from "../model/use-draggable-card.ts";
import { useDraggableBoard } from "../model/use-draggable-board.ts";

import { useBoardCardSearch } from "../view-model/use-board-card-search.ts";
import { useUnassignedToggler } from "../view-model/use-unassigned-toggler.ts";

import { BoardLayout } from "../ui/board-layout.tsx";
import {
  DraggableCardWrapper,
  StartDraggableCardWrapper,
} from "../ui/draggable-card-wrappers.tsx";
import { DraggableCardInner } from "../ui/draggable-card-inner.tsx";
import { StaticColumn } from "../ui/static-column.tsx";
import { AddCardButton } from "../ui/add-card-button.tsx";
import { BoardSearchInput } from "../ui/search-inputs.tsx";
import { ToggleUnassignedButton } from "../ui/toggle-unassigned-button.tsx";
import { DeleteColumnButton, EditColumnButton } from "../ui/column-actions.tsx";

import { SortableColumn } from "./sortable-column.tsx";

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
  const cards = useBoardStoreCards();
  const setCards = useSetBoardCards();
  const columns = useBoardStoreColumns();
  const setColumns = useSetBoardColumns();

  const { updateCard } = useUpsertCard();
  const { handleDeleteCard } = useDeleteCard();
  const { handleColumnDelete } = useDeleteColumn();

  const { boardCardSearchInputProps, boardCards } = useBoardCardSearch({
    cards,
  });

  const unassignedToggler = useUnassignedToggler();

  const draggableColumn = useDraggableColumn(
    { columns, setColumns },
    { patchApiColumn },
  );

  const draggableCard = useDraggableCard({ cards, setCards }, { updateCard });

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
      search={<BoardSearchInput {...boardCardSearchInputProps} />}
    >
      {getSortableBoardColumns(columns).map((column) => (
        <SortableColumn
          key={column.id}
          boardCards={boardCards}
          column={column}
          headerActions={
            <>
              <EditColumnButton onClick={handleEditColumnModalOpen(column)} />
              <DeleteColumnButton onClick={handleColumnDelete(column.id)} />
            </>
          }
          footerActions={
            <AddCardButton onClick={handleAddCardModalOpen(column.id)} />
          }
          renderCard={(card) => (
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
          )}
          getDraggableColumnInnerProps={getDraggableColumnInnerProps}
          {...getDraggableColumnProps(column)}
        />
      ))}

      {unassignedToggler.showUnassigned && (
        <StaticColumn title={"Unassigned Cards"}>
          {getUnassignedCards(boardCards, columns).map((card) => (
            <StartDraggableCardWrapper
              key={card.id}
              {...getStartDraggableCardProps(card)}
            >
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
