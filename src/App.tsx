import {
  CardModal,
  CardModalProvider,
  useCardModalContext,
} from "./modules/cardModal";
import {
  ColumnModal,
  ColumnModalProvider,
  useColumnModalContext,
} from "./modules/columnModal";

import { ActionButtons } from "./components/ActionButtons";
import { Column } from "./components/Column";
import { ColumnCard } from "./components/ColumnCard";
import { DragHandle } from "./components/DragHandle";

import { Search } from "./ui/Search";

import { useColumns } from "./hooks/useColumns";
import { useCards } from "./hooks/useCards";
import { useDragColumn } from "./hooks/useDragColumn";
import { useDragCard } from "./hooks/useDragCard";
import { useUnassigned } from "./hooks/useUnassigned";
import { useFilter } from "./hooks/useFilter";

import { sortByOrder } from "./lib/sortByOrder";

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

  const { setIsCardModalOpen, setEditingCard, setActiveColumnId } =
    useCardModalContext();

  const { showUnassigned, setShowUnassigned } = useUnassigned();

  const {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  } = useFilter({ cards, columns });

  const { setIsColumnModalOpen, setEditingColumn } = useColumnModalContext();

  const handleDragEnd = () => {
    handleDragCardEnd();
    handleDragColumnEnd();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 items-center">
            <button
              onClick={() => setIsColumnModalOpen(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add Column
            </button>
            <button
              onClick={() => setShowUnassigned(!showUnassigned)}
              className={`px-4 py-2 rounded border ${
                showUnassigned
                  ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
            </button>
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
              dragOverColumnId={dragOverColumnId}
              dragHandle={<DragHandle />}
              cards={getColumnCards(column.id)}
              renderCard={(card) => (
                <ColumnCard
                  key={card.id}
                  card={card}
                  onDragStart={(e) => handleCardDragStart(e, card)}
                  onDragOver={(e) => handleCardDragOver(e, card.id)}
                  onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                  draggedCard={draggedCard}
                  dragOverCardId={dragOverCardId}
                  actionButtons={
                    <ActionButtons
                      onEdit={() => {
                        setEditingCard(card);
                        setIsCardModalOpen(true);
                      }}
                      onDelete={() => deleteCard(card.id)}
                    />
                  }
                  dragHandle={<DragHandle />}
                  onDragEnd={handleDragEnd}
                />
              )}
              renderSearch={(value, onChange) => (
                <Search
                  value={value}
                  onChange={onChange}
                  placeholder="Search in column..."
                />
              )}
              length={getColumnCards(column.id).length}
              onAdd={() => {
                setIsCardModalOpen(true);
                setActiveColumnId(column.id);
              }}
              actionButtons={
                <ActionButtons
                  onEdit={() => {
                    setEditingColumn(column);
                    setIsColumnModalOpen(true);
                  }}
                  onDelete={() => deleteColumn(column.id)}
                />
              }
            />
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Unassigned Cards</h2>
              </div>
              <div className="space-y-2">
                {sortByOrder(
                  allFilteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId),
                  ),
                ).map((card) => (
                  <ColumnCard
                    key={card.id}
                    card={card}
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, card.id)}
                    draggedCard={draggedCard}
                    dragOverCardId={dragOverCardId}
                    actionButtons={
                      <ActionButtons
                        onEdit={() => {
                          setEditingCard(card);
                          setIsCardModalOpen(true);
                        }}
                        onDelete={() => deleteCard(card.id)}
                      />
                    }
                    dragHandle={<DragHandle />}
                    onDragEnd={handleDragEnd}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modals */}

        <CardModal
          columns={columns}
          createCard={createCard}
          updateCard={updateCard}
        />

        <ColumnModal createColumn={createColumn} updateColumn={updateColumn} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CardModalProvider>
      <ColumnModalProvider>
        <AppContent />
      </ColumnModalProvider>
    </CardModalProvider>
  );
}
