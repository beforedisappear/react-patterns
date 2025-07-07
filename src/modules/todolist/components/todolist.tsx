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
import { Input } from "@/shared/input";
import { Button } from "@/shared/button";
import { globalEventEmmiter } from "@/interfaces/event-emitter";

export const Todolist = () => {
  const { columns, deleteColumn, moveColumn } = useColumns({
    shouldFetch: true,
  });

  const clickAddColumn = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "clickAddColumn",
  );

  const clickEditColumn = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "clickEditColumn",
  );

  const clickAddCard = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "clickAddCard",
  );

  const { isShowUnassignedColumn, toggleIsShowUnassignedColumn } =
    useUnasignhedColumn();

  const { cards, deleteCard, moveCard } = useCards({ shouldFetch: true });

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
        columns={sortedColumns.map((column) => (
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
                  clickAddCard(column.id);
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
                    />
                  ))}
                </>
              );
            }}
          </TasksColumn>
        ))}
        unasignedColumn={
          isShowUnassignedColumn ? (
            <UnassignedTasksColumn
              columns={columns}
              deleteCard={deleteCard}
              filteredCards={filteredCards}
              handleCardDragStart={handleCardDragStart}
              sortByOrder={sortByOrder}
            />
          ) : null
        }
      />
    </>
  );
};
