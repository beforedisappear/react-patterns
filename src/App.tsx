import { useState } from "react";
import { CardTile } from "./components/card-tile";
import { EditActions } from "./components/editActions";
import { ColumnComponent } from "./components/column";
import { Modal } from "./components/modal";
import {
  useCards,
  useColumns,
  useUnassigned,
  useColumnEdit,
  useCardEdit,
  useColumnDrag,
  useCardDrag,
} from "./hooks";
import { cardsFilters } from "./shared/cards-filters";
import { sortByOrder } from "./shared/utils";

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

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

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
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
    activeColumnId,
    setActiveColumnId,
  } = useColumnEdit();

  const {
    editingCard,
    setEditingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
  } = useCardEdit(activeColumnId);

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
              onClick={() => setIsColumnModalOpen(true)}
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
                      onEdit={() => {
                        setEditingColumn(column);
                        setIsColumnModalOpen(true);
                      }}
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
                        onEdit={() => {
                          setEditingCard(card);
                          setIsCardModalOpen(true);
                        }}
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
                  onClick={() => {
                    setActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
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
                        onEdit={() => {
                          setEditingCard(card);
                          setIsCardModalOpen(true);
                        }}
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
        {isColumnModalOpen && (
          <Modal
            header={editingColumn ? "Edit Column" : "Add Column"}
            onClose={() => {
              setIsColumnModalOpen(false);
              setEditingColumn(null);
            }}
            onSubmit={(e) => {
              e.preventDefault();
              if (editingColumn) {
                updateColumn(
                  editingColumn.id,
                  columnTitle,
                  editingColumn.order,
                );
              } else {
                createColumn(columnTitle);
              }

              setIsColumnModalOpen(false);
              setEditingColumn(null);
              setColumnTitle("");
            }}
            body={
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  type="text"
                  value={columnTitle}
                  onChange={(e) => setColumnTitle(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  required
                  autoFocus
                />
              </div>
            }
            actionButtons={
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsColumnModalOpen(false);
                    setEditingColumn(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
                >
                  {editingColumn ? "Update" : "Create"}
                </button>
              </>
            }
          />
        )}

        {isCardModalOpen && (
          <Modal
            header={editingCard ? "Edit Card" : "Add Card"}
            onClose={() => {
              setIsCardModalOpen(false);
              setEditingCard(null);
              setActiveColumnId(null);
            }}
            onSubmit={(e) => {
              e.preventDefault();
              const columnId = editingCard ? cardColumnId : activeColumnId;

              if (editingCard) {
                updateCard(
                  editingCard.id,
                  cardTitle,
                  cardDescription,
                  columnId === "" ? null : columnId,
                  editingCard.order,
                );
              } else {
                if (!columnId) {
                  return;
                }
                createCard(columnId, cardTitle, cardDescription);
              }

              setIsCardModalOpen(false);
              setEditingCard(null);
              setActiveColumnId(null);
              setCardTitle("");
              setCardDescription("");
              setCardColumnId("");
            }}
            body={
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    value={cardDescription}
                    onChange={(e) => setCardDescription(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    rows={3}
                    required
                  />
                </div>
                {editingCard && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Column
                    </label>
                    <select
                      value={cardColumnId}
                      onChange={(e) => setCardColumnId(e.target.value)}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">No Column</option>
                      {columns.map((column) => (
                        <option key={column.id} value={column.id}>
                          {column.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            }
            actionButtons={
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsCardModalOpen(false);
                    setEditingCard(null);
                    setActiveColumnId(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
                >
                  {editingCard ? "Update" : "Create"}
                </button>
              </>
            }
          />
        )}
      </div>
    </div>
  );
}

export default App;
