import { Search } from "@/shared/ui/Search";
import { BoardColumn } from "../ui/BoardColumn";
import { DragHandle } from "../ui/DragHandle";
import { ActionButtons } from "../ui/ActionButtons";
import { BoardColumnCard } from "../ui/BoardColumnCard";
import { BoardColumnCardAssignee } from "../ui/BoardColumnCardAssignee";
import { BoardHeader } from "../ui/BoardHeader";
import { BoardLayout } from "../ui/BoardLayout";

import { useCards, useColumns } from "@/services/board";
import { useDragColumn } from "../viewModel/useDragColumn";
import { useDragCard } from "../viewModel/useDragCard";
import { useFilter } from "../model/useFilter";
import { useUserList } from "@/services/user";
import { useUnassigned } from "../model/useUnassigned";

import { globalEventEmmiter } from "@/kernel/events";
import { getUnassignedCards } from "../domain/card";

export function Board() {
  const { cards, deleteCard } = useCards();

  const { columns, deleteColumn } = useColumns({ shouldFetch: true });

  const { users } = useUserList({ shouldFetch: true });

  const { dragOverColumnId, handleColumnDragEnd, getDragColumnProps } =
    useDragColumn();

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragEnd,
    getDragCardProps,
    handleCardDragOver,
    handleCardDrop,
  } = useDragCard();

  const { showUnassigned, setShowUnassigned } = useUnassigned();

  const {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  } = useFilter({ cards, columns });

  const handleDragEnd = () => {
    handleCardDragEnd();
    handleColumnDragEnd();
  };

  const unassignedColumn = {
    id: "unassigned",
    title: "Unassigned Cards",
    order: 0,
  };

  return (
    <BoardLayout
      header={
        <BoardHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showUnassigned={showUnassigned}
          setShowUnassigned={setShowUnassigned}
        />
      }
    >
      {sortedColumns.map((column) => (
        <BoardColumn
          key={column.id}
          column={column}
          dndColumnProps={{
            ...getDragColumnProps(column),
            onDragEnd: handleDragEnd,
          }}
          dndCardProps={{
            onDragOver: (e) => handleCardDragOver(e, column.id),
            onDrop: (e) => handleCardDrop(e, column.id),
          }}
          onAdd={() => globalEventEmmiter.emit("openAddCardModal", column.id)}
          isDragOver={dragOverColumnId === column.id}
          dragHandle={<DragHandle />}
          cards={getColumnCards(column.id)}
          length={getColumnCards(column.id).length}
          renderCard={(card) => (
            <BoardColumnCard
              key={card.id}
              title={card.title}
              description={card.description}
              dndProps={{
                ...getDragCardProps(card, column),
                onDragEnd: handleDragEnd,
              }}
              isDragged={draggedCard?.id === card.id}
              isDragOver={dragOverCardId === card.id}
              dragHandle={<DragHandle />}
              assignee={
                <BoardColumnCardAssignee
                  name={users.find((user) => user.id === card.assigneeId)?.name}
                />
              }
              actionButtons={
                <ActionButtons
                  onDelete={() => deleteCard(card.id)}
                  onEdit={() =>
                    globalEventEmmiter.emit("openEditCardModal", card)
                  }
                />
              }
            />
          )}
          renderSearch={(value, onChange) => (
            <Search
              value={value}
              onChange={onChange}
              placeholder="Search in column..."
            />
          )}
          actionButtons={
            <ActionButtons
              onDelete={() => deleteColumn(column.id)}
              onEdit={() =>
                globalEventEmmiter.emit("openEditColumnModal", column)
              }
            />
          }
        />
      ))}

      {/* Unassigned Cards */}
      {showUnassigned && (
        <BoardColumn
          cards={getUnassignedCards(allFilteredCards, columns)}
          length={allFilteredCards.length}
          column={unassignedColumn}
          renderCard={(card) => (
            <BoardColumnCard
              key={card.id}
              title={card.title}
              description={card.description}
              dndProps={{
                ...getDragCardProps(card, unassignedColumn),
                onDragEnd: handleDragEnd,
              }}
              isDragged={draggedCard?.id === card.id}
              isDragOver={dragOverCardId === card.id}
              dragHandle={<DragHandle />}
              actionButtons={
                <ActionButtons
                  onEdit={() =>
                    globalEventEmmiter.emit("openEditCardModal", card)
                  }
                  onDelete={() => deleteCard(card.id)}
                />
              }
            />
          )}
        />
      )}
    </BoardLayout>
  );
}
