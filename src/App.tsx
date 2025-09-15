import {
  AddCardModal,
  EditCardModal,
  CardModalProvider,
  useCardModalContext,
} from "./modules/cardModal";
import {
  AddColumnModal,
  EditColumnModal,
  ColumnModalProvider,
  useColumnModalContext,
} from "./modules/columnModal";

import { ActionButtons } from "./components/ActionButtons";
import { Column } from "./components/Column";
import { ColumnCard } from "./components/ColumnCard";
import { DragHandle } from "./components/DragHandle";

import { Search } from "./ui/Search";
import { Layout } from "./ui/Layout";
import { Button } from "./ui/Button";

import { useColumns } from "./hooks/useColumns";
import { useCards } from "./hooks/useCards";
import { useDragColumn } from "./hooks/useDragColumn";
import { useDragCard } from "./hooks/useDragCard";
import { useUnassigned } from "./hooks/useUnassigned";
import { useFilter } from "./hooks/useFilter";

import { BoardApiContext } from "./hooks/useBoardApi";
import { boardApi } from "./services/boardApi";

function AppContent() {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();

  const { columns, setColumns, createColumn, updateColumn, deleteColumn } =
    useColumns({
      cards,
      setCards,
    });

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleDragColumnEnd,
  } = useDragColumn({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleDragCardEnd,
  } = useDragCard({ cards, setCards, updateCard });

  const { onOpenAddCardModal, onOpenEditCardModal } = useCardModalContext();

  const { showUnassigned, setShowUnassigned } = useUnassigned();

  const {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  } = useFilter({ cards, columns });

  const { onOpenAddColumnModal, onOpenEditColumnModal } =
    useColumnModalContext();

  const handleDragEnd = () => {
    handleDragCardEnd();
    handleDragColumnEnd();
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-4 items-center">
          <Button onClick={onOpenAddColumnModal}>Add Column</Button>

          <Button
            onClick={() => setShowUnassigned(!showUnassigned)}
            variant={showUnassigned ? "tertiary" : "secondary"}
          >
            {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
          </Button>
        </div>

        <div className="w-64">
          <Search
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cards..."
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto">
        {sortedColumns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onDragStart={(e) => handleColumnDragStart(e, column)}
            onDragOver={(e) => handleColumnDragOver(e, column.id)}
            onDrop={(e) => handleColumnDrop(e, column.id)}
            onDragEnd={handleDragEnd}
            onDragCardOver={(e) => handleCardDragOver(e, column.id)}
            onDragCardDrop={(e) => handleCardDrop(e, column.id)}
            onAdd={() => onOpenAddCardModal(column.id)}
            dragOverColumnId={dragOverColumnId}
            dragHandle={<DragHandle />}
            cards={getColumnCards(column.id)}
            length={getColumnCards(column.id).length}
            renderCard={(card) => (
              <ColumnCard
                key={card.id}
                card={card}
                onDragStart={(e) => handleCardDragStart(e, card)}
                onDragOver={(e) => handleCardDragOver(e, card.id)}
                onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                dragHandle={<DragHandle />}
                onDragEnd={handleDragEnd}
                actionButtons={
                  <ActionButtons
                    onDelete={() => deleteCard(card.id)}
                    onEdit={() => onOpenEditCardModal(card)}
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
                onEdit={() => onOpenEditColumnModal(column)}
              />
            }
          />
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <Column
            cards={allFilteredCards.filter(
              (card) =>
                card.columnId === null ||
                columns.every((col) => col.id !== card.columnId),
            )}
            length={allFilteredCards.length}
            column={{ id: "unassigned", title: "Unassigned Cards", order: 0 }}
            renderCard={(card) => (
              <ColumnCard
                key={card.id}
                card={card}
                onDragStart={(e) => handleCardDragStart(e, card)}
                onDragOver={(e) => handleCardDragOver(e, card.id)}
                onDrop={(e) => handleCardDrop(e, card.id)}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                dragHandle={<DragHandle />}
                onDragEnd={handleDragEnd}
                actionButtons={
                  <ActionButtons
                    onEdit={() => onOpenEditCardModal(card)}
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
          />
        )}
      </div>

      {/* Modals */}

      <AddCardModal createCard={createCard} />
      <EditCardModal columns={columns} updateCard={updateCard} />
      <AddColumnModal createColumn={createColumn} />
      <EditColumnModal updateColumn={updateColumn} />
    </Layout>
  );
}

export default function App() {
  return (
    <CardModalProvider>
      <ColumnModalProvider>
        <BoardApiContext.Provider value={boardApi}>
          <AppContent />
        </BoardApiContext.Provider>
      </ColumnModalProvider>
    </CardModalProvider>
  );
}
