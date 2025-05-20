import { TaskCard } from "./components/task-card";
import { TasksColumn } from "./components/tasks-column";
import { ColumnHeader } from "./components/column-header";
import { ColumnManager } from "./components/column-manager";
import { UnassignedTasksColumn } from "./components/unasigned-tasks-column";
import { Button } from "./components/button";
import { useColumns } from "./hooks/use-columns";
import { useFilters } from "./hooks/use-filters";
import { useUnasignhedColumn } from "./hooks/use-unasignhed-column";
import { useDragColumn } from "./hooks/use-drag-column";
import { useDragCard } from "./hooks/use-drag-card";
import { TodoLayout } from "./components/todo-layout";
import { Input } from "./components/input";
import { InputVariant } from "./hooks/types";
import { useCards } from "./hooks/use-cards";
import { CardModalProvider } from "./card-modal/components/card-modal-provider";
import { useCardModalOpen } from "./card-modal/hooks/use-card-modal-open";
import { CardModal } from "./card-modal/card-modal";
import { ColumnModal } from "./column-modal/column-modal";
import { ColumnModalProvider } from "./column-modal/column-modal-provider";
import { useColumnModalOpen } from "./column-modal/hooks/use-column-modal-open";

const AppContent = () => {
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
                  variant={InputVariant.SECONDARY}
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

      <ColumnModal addColumn={addColumn} updateColumn={updateColumn} />

      <CardModal
        columns={columns}
        createCard={createCard}
        updateCard={updateCard}
      />
    </>
  );
};

export default function App() {
  return (
    <ColumnModalProvider>
      <CardModalProvider>
        <AppContent />
      </CardModalProvider>
    </ColumnModalProvider>
  );
}
