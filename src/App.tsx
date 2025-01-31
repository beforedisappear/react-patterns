import { TaskCard } from "./components/TaskCard";
import { Actions } from "./components/Actions";
import { TaskColumn } from "./components/Column";
import { Header } from "./components/Header";
import { useCards } from "./hooks/use-cards";
import { useColumns } from "./hooks/use-columns";
import { useFilterCards } from "./hooks/use-filter-cards";
import { useUnassignedCards } from "./hooks/use-unasigned-cards";
import { sortByOrder } from "./utils";
import { UseCardDnd } from "./hooks/use-card-dnd";
import { UseColumnDnd } from "./hooks/use-column-dnd";
import { DragHandle } from "./components/DragHandle";
import { BoardLayout } from "./components/BoardLayout";
import { BoardActions } from "./components/ColumnActions";
import { CardGroup } from "./components/CardGroup";
import ColumnList from "./components/ColumnList";
import { BoardModalProvider } from "./hooks/board-modals-context";
import {
  CreateCardModal,
  UpdateCardModal,
  useCardModalOpen,
} from "./modal/card-modal";
import {
  CreateColumnModal,
  UpdateColumnModal,
  useColumnModalOpen,
} from "./modal/column-modal";
import { useModal as useCardModal } from "./modal/card-modal/hooks/use-card-modal";
import { useModal as useColumnModal } from "./modal/column-modal/hooks/use-column-modal";

export const API_BASE_URL = "http://localhost:3001";

function AppContent() {
  const {
    cards,
    deleteCardsByColumnId,
    createCard,
    updateCard,
    deleteCard,
    moveCard,
  } = useCards();

  const { addColumnClick, editColumnClick } = useColumnModalOpen();

  const { editCardClick, addCardClick } = useCardModalOpen();

  const { columns, deleteColumn, updateColumn, createColumn, moveColumn } =
    useColumns(deleteCardsByColumnId);

  const { filteredCards, searchQuery, changeSearchQuery } =
    useFilterCards(cards);

  const { unassignedCards, showUnassigned, setShowUnassigned } =
    useUnassignedCards(columns, filteredCards);

  const {
    draggedCard,
    handleCardDragEnd,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragStart,
    dragOverCardId,
  } = UseCardDnd(cards, updateCard, moveCard);

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragEnd,
  } = UseColumnDnd(moveColumn);
  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string, columnSearch: string) => {
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  const handleDragEnd = () => {
    handleCardDragEnd();
    handleColumnDragEnd();
  };

  return (
    <BoardLayout>
      <Header
        actions={
          <BoardActions
            onAddColumnClick={addColumnClick}
            onShowUnassignedClick={() => setShowUnassigned(!showUnassigned)}
            showUnassigned={showUnassigned}
          />
        }
        search={
          <input
            type="text"
            placeholder="Search cards..."
            value={searchQuery}
            onChange={(e) => changeSearchQuery(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        }
      />
      <ColumnList>
        {sortedColumns.map((column) => (
          <TaskColumn
            key={column.id}
            title={column.title}
            dragHandle={<DragHandle />}
            draggable
            onDragStart={(e) => handleColumnDragStart(e, column)}
            onDragOver={(e) => handleColumnDragOver(e, column.id)}
            onDrop={(e) => handleColumnDrop(e, column.id)}
            onDragEnd={handleDragEnd}
            isDragOverColumn={dragOverColumnId === column.id}
            actions={
              <Actions
                onClickDelete={() => deleteColumn(column.id)}
                onClickEdit={() => editColumnClick(column)}
              />
            }
            renderContent={(searchQuery) => (
              <CardGroup
                addCard={() => addCardClick(column.id)}
                cardsLength={getColumnCards(column.id, searchQuery).length}
                draggedCard={draggedCard}
                onCardDragOver={(e) => handleCardDragOver(e, column.id)}
                onDrop={(e) => handleCardDrop(e, column.id)}
              >
                {getColumnCards(column.id, searchQuery).map((card) => (
                  <TaskCard
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    onDragEnd={handleDragEnd}
                    isDragOverCard={dragOverCardId === card.id}
                    isDraggedCard={draggedCard?.id === card.id}
                    card={card}
                    dragHandle={<DragHandle />}
                    actions={
                      <Actions
                        onClickDelete={() => deleteCard(card.id)}
                        onClickEdit={() => editCardClick(card)}
                      />
                    }
                  />
                ))}
              </CardGroup>
            )}
          />
        ))}
        {/* Unassigned Cards */}
        {showUnassigned && (
          <TaskColumn
            title="Unassigned Cards"
            renderContent={() => (
              <>
                {unassignedCards.map((card) => (
                  <TaskCard
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    card={card}
                    dragHandle={<DragHandle />}
                    actions={
                      <Actions
                        onClickDelete={() => deleteCard(card.id)}
                        onClickEdit={() => editCardClick(card)}
                      />
                    }
                  />
                ))}
              </>
            )}
          />
        )}
      </ColumnList>
      <CreateCardModal createCard={createCard} />
      <UpdateCardModal columns={columns} updateCard={updateCard} />
      <CreateColumnModal createColumn={createColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />
    </BoardLayout>
  );
}

export default function App() {
  const cardModal = useCardModal();
  const columnModal = useColumnModal();
  return (
    <BoardModalProvider value={{ ...cardModal, ...columnModal }}>
      <AppContent />
    </BoardModalProvider>
  );
}
