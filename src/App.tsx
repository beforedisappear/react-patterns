import { PageTasksLayout } from "./page-tasks/page-tasks-layout";
import {
  ColumnBody,
  ColumnBodyUnsigned,
  ColumnCardGroup,
  ColumnCardItem,
  ColumnCardItemUnsigned,
  ColumnHead,
  ColumnSearch,
  Head,
} from "./components";
import {
  useCards,
  useColumns,
  useEditCard,
  useEditColumn,
  useSearchCard,
  useShowUnassigned,
  useDragColumn,
  useDragCard,
} from "./hooks";
import { ColumnCreateModal } from "./tasks-modal/modals/column-create-modal";
import { useTasksModalContext } from "./tasks-modal/context/use-tasks-modal-context";
import { ColumnUpdateModal } from "./tasks-modal/modals/column-update-modal";
import { CardCreateModal } from "./tasks-modal/modals/card-create-modal";
import { CardUpdateModal } from "./tasks-modal/modals/card-update-modal";

function App() {
  const { columns, createColumn, updateColumn, deleteColumn, updateAllColumn } =
    useColumns();
  const {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
    deleteCardFromColumn,
  } = useCards();

  const {
    searchQuery,
    setSearchQuery,
    columnSearchQueries,
    setColumnSearchQueries,
    filteredUnsignedCards,
    sortedColumns,
    getSortedColumnCards,
  } = useSearchCard({ cards, columns });

  const { editingCard, setEditingCard, activeColumnId, setActiveColumnId } =
    useEditCard();
  const { editingColumn, setEditingColumn } = useEditColumn();
  const { showUnassigned, setShowUnassigned } = useShowUnassigned();
  const {
    dragOverColumnId,
    setDraggedColumn,
    setDragOverColumnId,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
  } = useDragColumn({
    columns,
    updateAllColumn,
  });
  const {
    dragOverCardId,
    draggedCard,
    setDragOverCardId,
    setDraggedCard,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragStart,
  } = useDragCard({
    cards,
    setCards,
    updateCard,
  });

  const { onToggleModal } = useTasksModalContext();

  const onDeleteColumn = async (id: string) => {
    deleteColumn(id);
    deleteCardFromColumn(id);
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  return (
    <PageTasksLayout
      head={
        <Head
          onOpenModal={() =>
            onToggleModal({ isOpen: true, modal: "createColumn" })
          }
          showUnassigned={!!showUnassigned}
          setShowUnassigned={setShowUnassigned}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      }
    >
      {sortedColumns.map((column) => (
        <ColumnBody
          key={column.id}
          column={column}
          dragOverColumnId={dragOverColumnId}
          handleColumnDragOver={handleColumnDragOver}
          handleColumnDragStart={handleColumnDragStart}
          handleColumnDrop={handleColumnDrop}
          handleDragEnd={handleDragEnd}
        >
          <ColumnHead
            column={column}
            deleteColumn={onDeleteColumn}
            onOpenModal={() => {
              setEditingColumn(column);
              onToggleModal({ isOpen: true, modal: "updateColumn" });
            }}
          />
          <ColumnSearch
            columnId={column.id}
            columnSearchQueries={columnSearchQueries}
            setColumnSearchQueries={setColumnSearchQueries}
          />
          <ColumnCardGroup
            column={column}
            draggedCard={draggedCard}
            cardsLength={getSortedColumnCards(column.id).length}
            handleCardDragOver={handleCardDragOver}
            handleCardDragStart={handleCardDragStart}
            handleCardDrop={handleCardDrop}
            onOpenModal={() => {
              setActiveColumnId(column.id);
              onToggleModal({ isOpen: true, modal: "createCard" });
            }}
            cards={getSortedColumnCards(column.id)}
            renderCards={(card) => (
              <ColumnCardItem
                key={card.id}
                card={card}
                column={column}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                handleCardDragStart={handleCardDragStart}
                handleCardDragOver={handleCardDragOver}
                handleCardDrop={handleCardDrop}
                handleDragEnd={handleDragEnd}
                deleteCard={deleteCard}
                onOpenModal={() => {
                  setEditingCard(card);
                  onToggleModal({ isOpen: true, modal: "updateCard" });
                }}
              />
            )}
          />
        </ColumnBody>
      ))}

      {/* Unassigned Cards */}
      {showUnassigned && (
        <ColumnBodyUnsigned
          cards={filteredUnsignedCards}
          renderCards={(card) => (
            <ColumnCardItemUnsigned
              key={card.id}
              card={card}
              deleteCard={deleteCard}
              handleCardDragStart={handleCardDragStart}
              onOpenModal={() => {
                setEditingCard(card);
                onToggleModal({ isOpen: true, modal: "updateCard" });
              }}
            />
          )}
        />
      )}

      {/* Modals */}
      <ColumnCreateModal title="Create Column" createColumn={createColumn} />
      <ColumnUpdateModal
        column={editingColumn}
        onClose={() => setEditingColumn(null)}
        updateColumn={updateColumn}
      />
      <CardCreateModal
        title="Add Card"
        createCard={createCard}
        columnId={activeColumnId}
        onCancel={() => {
          setActiveColumnId(null);
        }}
      />
      <CardUpdateModal
        title="Edit Card"
        updateCard={updateCard}
        editingCard={editingCard}
        columns={columns}
        onCancel={() => setEditingCard(null)}
      />
    </PageTasksLayout>
  );
}

export default App;
