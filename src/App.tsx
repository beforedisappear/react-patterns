import { useState } from "react";
import { CardTile } from "./components/card-tile";
import { EditActions } from "./components/editActions";
import { ColumnComponent } from "./components/column";
import {
  useCards,
  useColumns,
  useUnassigned,
  useColumnDrag,
  useCardDrag,
} from "./hooks";
import { cardsFilters } from "./shared/cards-filters";
import { sortByOrder } from "./shared/utils";
import { ModalProvider } from "./modal/modal-provider";
import { useCardModalOpen } from "./modal/use-card-modal-open";
import { useColumnModalOpen } from "./modal/use-column-modal-open";
import { ColumnModal } from "./modal/components/column";
import { CardModal } from "./modal/components/card";

const DragHandle = () => (
  <svg
    className="w-4 h-4 text-gray-400 cursor-move"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

function AppComponent() {
  const [searchQuery, setSearchQuery] = useState("");

  const { addCard, editCard } = useCardModalOpen();
  const { addColumn, editColumn, activeColumnId, setActiveColumnId } =
    useColumnModalOpen();

  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();
  const {
    columns,
    setColumns,
    sortedColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  } = useColumns({ cards, setCards });

  const { showUnassigned, toggleUnassigned } = useUnassigned();

  const {
    dragOverColumnId,
    onDragEndColumn,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
  } = useColumnDrag({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    onDragEndCard,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
  } = useCardDrag({
    cards,
    setCards,
    updateCard,
  });

  const { filteredCards, getColumnCards } = cardsFilters(cards, searchQuery);

  const handleDragEnd = () => {
    onDragEndColumn();
    onDragEndCard();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 items-center">
            <button
              onClick={addColumn}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add Column
            </button>
            <button
              onClick={toggleUnassigned}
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
            <input
              type="text"
              placeholder="Search cards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <ColumnComponent
              key={column.id}
              columnDragActions={{
                onDragStart: (e) => handleColumnDragStart(e, column),
                onDragOver: (e) => handleColumnDragOver(e, column.id),
                onDrop: (e) => handleColumnDrop(e, column.id),
                onDragEnd: handleDragEnd,
              }}
              headerClassName={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
              header={
                <>
                  <div className="flex items-center gap-2">
                    <div className="cursor-grab active:cursor-grabbing">
                      <DragHandle />
                    </div>
                    <h2 className="text-lg font-semibold">{column.title}</h2>
                  </div>
                  <div className="flex gap-2">
                    <EditActions
                      onDelete={() => deleteColumn(column.id)}
                      onEdit={() => editColumn(column)}
                    />
                  </div>
                </>
              }
              renderSearch={({ value, onChange }) => (
                <input
                  type="text"
                  placeholder="Search in column..."
                  value={value}
                  onChange={onChange}
                  className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              )}
              bodyClassName={(searchQuery) =>
                `min-h-[50px] ${
                  draggedCard &&
                  getColumnCards(column.id, searchQuery).length === 0
                    ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                    : ""
                }`
              }
              cardDragActions={{
                onDragOver: (e) => handleCardDragOver(e, column.id),
                onDrop: (e) => handleCardDrop(e, column.id),
              }}
              renderBody={(searchQuery) =>
                getColumnCards(column.id, searchQuery).map((card) => (
                  <CardTile
                    key={card.id}
                    card={card}
                    actions={
                      <EditActions
                        onEdit={() => editCard(card)}
                        onDelete={() => deleteCard(card.id)}
                        className={"text-sm"}
                      />
                    }
                    draggedCardId={draggedCard?.id}
                    dragOverCardId={dragOverCardId}
                    drugHandle={<DragHandle />}
                    dragActions={{
                      onDragStart: (e) => handleCardDragStart(e, card),
                      onDragOver: (e) => handleCardDragOver(e, card.id),
                      onDragEnd: handleDragEnd,
                    }}
                    dropActions={{
                      onDrop: (e) => handleCardDrop(e, column.id, card.id),
                    }}
                  />
                ))
              }
              actionButton={
                <button
                  onClick={() => addCard(column.id)}
                  className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                >
                  + Add Card
                </button>
              }
            />
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <ColumnComponent
              header={
                <h2 className="text-lg font-semibold">Unassigned Cards</h2>
              }
              renderBody={() =>
                sortByOrder(
                  filteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId),
                  ),
                ).map((card) => (
                  <CardTile
                    key={card.id}
                    card={card}
                    actions={
                      <EditActions
                        onEdit={() => editCard(card)}
                        onDelete={() => deleteCard(card.id)}
                        className={"text-sm"}
                      />
                    }
                    drugHandle={<DragHandle />}
                    dragActions={{
                      onDragStart: (e) => handleCardDragStart(e, card),
                    }}
                  />
                ))
              }
            />
          )}
        </div>

        {/* Modals */}
        <ColumnModal createColumn={createColumn} updateColumn={updateColumn} />

        <CardModal
          columns={columns}
          createCard={createCard}
          updateCard={updateCard}
          activeColumnId={activeColumnId}
          setActiveColumnId={setActiveColumnId}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ModalProvider>
      <AppComponent />
    </ModalProvider>
  );
}
