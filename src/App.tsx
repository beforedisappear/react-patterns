import { TaskCard } from "./components/task-card";
import { TasksColumn } from "./components/tasks-column";
import { ColumnHeader } from "./components/column-header";
import { ColumnManager } from "./components/column-manager";
import { UnassignedTasksColumn } from "./components/unasigned-tasks-column";
import { Modal } from "./components/modal";
import { Button } from "./components/button";
import { useColumns } from "./hooks/use-columns";
import { useColumnForm } from "./hooks/use-column-form";
import { useFilters } from "./hooks/use-filters";
import { useUnasignhedColumn } from "./hooks/use-unasignhed-column";
import { useDragColumn } from "./hooks/use-drag-column";
import { useDragCard } from "./hooks/use-drag-card";
import { TodoLayout } from "./components/todo-layout";
import { Input } from "./components/input";
import { InputVariant } from "./hooks/types";
import CardForm from "./components/card-form";
import { TaskForm } from "./components/task-form";
import { useCardModal } from "./hooks/use-card-modal";
import { useCards } from "./hooks/use-cards";
import { useCardForm } from "./hooks/use-card-form";
import useColumnModal from "./hooks/use-column-modal";

function App() {
  const { columns, addColumn, deleteColumn, updateColumn, moveColumn } =
    useColumns();

  const {
    clickAddColumn,
    clickEditColumn,
    closeColumnModal,
    isEditingColumn,
    selectedColumn,
  } = useColumnModal({ columns });

  const {
    handleChangeColumnTitle,
    handleAddColumn,
    handleDeleteColumn,
    handleUpdateColumn,
    columnFormData,
  } = useColumnForm({ selectedColumn, addColumn, deleteColumn, updateColumn });

  const { isShowUnassignedColumn, toggleIsShowUnassignedColumn } =
    useUnasignhedColumn();

  const { cards, createCard, deleteCard, updateCard, moveCard } = useCards();

  const {
    isCardModalOpen,
    clickAddCard,
    clickEditCard,
    closeCardModal,
    isCardModalEdit,
    selectedCard,
  } = useCardModal({ cards });

  const {
    handleChangeCardTitle,
    handleChangeCardDescription,
    handleChangeCardColumn,
    handleCreateCard,
    handleUpdateCard,
    cardFormData,
  } = useCardForm({ selectedCard, createCard, updateCard, closeCardModal });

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
            onAddColumn={clickAddColumn}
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
                onDeleteColumn={() => handleDeleteColumn(column.id)}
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

      <Modal
        isOpen={!!selectedColumn}
        title={isEditingColumn ? "Edit  column" : "Add column"}
        onClose={closeColumnModal}
        footer={
          <>
            <Button variant="gray-outlined" onClick={closeColumnModal}>
              Cancel
            </Button>
            <Button form="columnForm" type="submit" variant="blue-outlined">
              {isEditingColumn ? "Update" : "Create"}
            </Button>
          </>
        }
      >
        <CardForm
          columnTitle={columnFormData?.title || ""}
          onChangeColumnTitle={handleChangeColumnTitle}
          formId="columnForm"
          onSubmit={() => {
            if (isEditingColumn) {
              handleUpdateColumn();
            } else {
              handleAddColumn();
            }

            closeColumnModal();
          }}
        />
      </Modal>

      <Modal
        isOpen={isCardModalOpen}
        title={isCardModalEdit ? "Edit Card" : "Add Card"}
        onClose={closeCardModal}
        footer={
          <>
            <Button variant="gray-outlined" onClick={closeCardModal}>
              Cancel
            </Button>
            <Button variant="blue-outlined" type="submit" form="card">
              {isCardModalEdit ? "Update" : "Create"}
            </Button>
          </>
        }
      >
        <TaskForm
          columns={columns}
          formData={{
            title: cardFormData?.title || "",
            description: cardFormData?.description || "",
            columnId: cardFormData?.columnId || "",
          }}
          formId="card"
          onSubmit={() => {
            if (isCardModalEdit) {
              handleUpdateCard();
            } else {
              handleCreateCard();
            }
            closeCardModal();
          }}
          formHandlers={{
            onChangeCardColumn: handleChangeCardColumn,
            onChangeCardDescription: handleChangeCardDescription,
            onChangeCardTitle: handleChangeCardTitle,
          }}
          isCardModalEdit={isCardModalEdit}
        />
      </Modal>
    </>
  );
}

export default App;
