import { TaskCard } from "./task-card";
import { ColumnHeader } from "./column-header";
import { ColumnManager } from "./column-manager";
import { UnassignedTasksColumn } from "./unasigned-tasks-column";
import { TodoLayout } from "./todo-layout";

import { useColumns } from "../hooks/use-columns";
import { useUnasignhedColumn } from "../hooks/use-unasignhed-column";
import { useCards } from "../hooks/use-cards";
import { useFilters } from "../hooks/use-filters";
import { useDragColumn } from "../hooks/use-drag-column";
import { useDragCard } from "../hooks/use-drag-card";
import { TasksColumn } from "./tasks-column";
import {
  AddCardModal,
  CardModalProvider,
  UpdateCardModal,
  useCardModalOpen,
} from "@/modules/card-modal";
import {
  AddColumnModal,
  ColumnModalProvider,
  UpdateColumnModal,
  useColumnModalOpen,
} from "@/modules/column-modal";
import { Input } from "@/shared/input";
import { Button } from "@/shared/button";

const TodolistContent = () => {
  const { columns, addColumn, deleteColumn, updateColumn, moveColumn } =
    useColumns();

  const { clickAddColumn, clickEditColumn } = useColumnModalOpen();
  const { clickAddCard, clickEditCard } = useCardModalOpen();

  const { isShowUnassignedColumn, toggleIsShowUnassignedColumn } =
    useUnasignhedColumn();

  const { cards, createCard, deleteCard, updateCard, moveCard } = useCards();

  const {
    sortedColumns,
    getColumnCards,
    setSearchQuery,
    searchQuery,
    filteredCards,
    sortByOrder,
  } = useFilters({
    columns,
    cards,
  });

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDrop,
    handleColumnDragOver,
    handleColumnDragEnd,
  } = useDragColumn(moveColumn);

  const {
    dragOverCardId,
    draggedCard,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
    handleDragCardEnd,
  } = useDragCard(moveCard);

  return (
    <>
      <TodoLayout
        columnManager={
          <ColumnManager
            onAddColumn={() => clickAddColumn(columns)}
            toggleShowUnassignedColumn={toggleIsShowUnassignedColumn}
            showUnassignedColumn={isShowUnassignedColumn}
            searchInput={
              <Input
                type="text"
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            }
          />
        }
      >
        {sortedColumns.map((column) => (
          <TasksColumn
            key={column.id}
            header={
              <ColumnHeader
                column={column}
                onDeleteColumn={() => deleteColumn(column.id)}
                openEditColumnModal={() => clickEditColumn(column)}
              />
            }
            renderSearch={(searchQuery, setSearchQuery) => {
              return (
                <Input
                  type="text"
                  placeholder="Search in column..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.currentTarget.value)}
                  variant={"secondary"}
                />
              );
            }}
            footer={
              <Button
                variant="text"
                onClick={() => {
                  clickAddCard(column.id, cards);
                }}
              >
                + Add Card
              </Button>
            }
            column={column}
            dragOverColumnId={dragOverColumnId}
            draggedCard={draggedCard}
            isDraggedCard={!!draggedCard}
            handleCardDragOver={handleCardDragOver}
            handleCardDrop={handleCardDrop}
            handleDragEnd={handleColumnDragEnd}
            handleColumnDragOver={handleColumnDragOver}
            handleColumnDragStart={handleColumnDragStart}
            handleColumnDrop={handleColumnDrop}
          >
            {(searchQuery) => {
              return (
                <>
                  {getColumnCards(column.id, searchQuery).map((card) => (
                    <TaskCard
                      key={card.id}
                      card={card}
                      column={column}
                      deleteCard={deleteCard}
                      dragOverCardId={dragOverCardId}
                      draggedCard={draggedCard}
                      handleCardDragOver={handleCardDragOver}
                      handleCardDragStart={handleCardDragStart}
                      handleCardDrop={handleCardDrop}
                      handleDragEnd={handleDragCardEnd}
                      onOpenEditCardModal={() => clickEditCard(card)}
                    />
                  ))}
                </>
              );
            }}
          </TasksColumn>
        ))}

        {isShowUnassignedColumn && (
          <UnassignedTasksColumn
            columns={columns}
            deleteCard={deleteCard}
            filteredCards={filteredCards}
            handleCardDragStart={handleCardDragStart}
            onOpenEditCardModal={clickEditCard}
            sortByOrder={sortByOrder}
          />
        )}
      </TodoLayout>

      <AddColumnModal addColumn={addColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />

      <AddCardModal createCard={createCard} columns={columns} />
      <UpdateCardModal updateCard={updateCard} columns={columns} />
    </>
  );
};

export function Todolist() {
  return (
    <ColumnModalProvider>
      <CardModalProvider>
        <TodolistContent />
      </CardModalProvider>
    </ColumnModalProvider>
  );
}
