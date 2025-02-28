import { useState } from "react";
import { BoardColumn } from "./components/BoardColumn";
import { Header } from "./components/Header";
import { ColumnCard } from "./components/ColumnCard";
import { Modal } from "./components/Modal";
import { sortByOrder } from "./utils/sordByOrder";
import { DragAndDrop } from "./components/DragAndDrop";
import { AddColumn } from "./components/AddColumn";
import { ShowUnassigned } from "./components/ShowUnassigned";
import { SearchCards } from "./components/SearchCards";
import { useColumns } from "./hooks/useColumns";
import { useCards } from "./hooks/useCards";
import { useDrag } from "./hooks/useDrag";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export const API_BASE_URL = "http://localhost:3001";

export const DragHandle = () => (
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

  const {
    columns,
    setColumns,
    showUnassigned,
    setShowUnassigned,
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
    activeColumnId,
    setActiveColumnId,
    createColumn,
    updateColumn,
  } = useColumns();

  const {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
    editingCard,
    setEditingCard,
    cardDescription,
    cardTitle,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    filteredCards,
  } = useCards({
    activeColumnId,
    searchQuery,
  });

  const {
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleCardDragStart,
    handleCardDragOver,
    handleDragEnd,
    handleCardDrop,
    draggedCard,
    dragOverColumnId,
    dragOverCardId,
  } = useDrag({
    columns,
    setColumns,
    setCards,
    updateCard,
    cards,
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          leftPart={
            <>
              <AddColumn setIsColumnModalOpen={setIsColumnModalOpen} />
              <ShowUnassigned
                setShowUnassigned={setShowUnassigned}
                showUnassigned={showUnassigned}
              />
            </>
          }
          rightPart={
            <SearchCards
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          }
        />

        <div className="flex gap-4 overflow-x-auto">
          {sortByOrder(columns).map((column) => (
            <DragAndDrop
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              key={column.id}
            >
              <BoardColumn
                handleCardDragStart={handleCardDragStart}
                setActiveColumnId={setActiveColumnId}
                setIsCardModalOpen={setIsCardModalOpen}
                draggedCard={draggedCard}
                handleCardDragOver={handleCardDragOver}
                handleCardDrop={handleCardDrop}
                onDragEnd={handleDragEnd}
                column={column}
                setColumns={setColumns}
                columns={columns}
                setCards={setCards}
                cards={cards}
                setEditingColumn={setEditingColumn}
                setIsColumnModalOpen={setIsColumnModalOpen}
                setEditingCard={setEditingCard}
                deleteCard={deleteCard}
                dragOverCardId={dragOverCardId}
                filteredCards={filteredCards}
                className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                  dragOverColumnId === column.id
                    ? "border-2 border-blue-500"
                    : ""
                }`}
              />
            </DragAndDrop>
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Unassigned Cards</h2>
              </div>
              <div className="space-y-2">
                {sortByOrder(
                  filteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId),
                  ),
                ).map((card) => (
                  <DragAndDrop
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDragEnd={handleDragEnd}
                    onDrop={(e) => handleCardDrop(e, card.id)}
                    key={card.id}
                  >
                    <ColumnCard
                      setEditingCard={setEditingCard}
                      setIsCardModalOpen={setIsCardModalOpen}
                      deleteCard={deleteCard}
                      card={card}
                      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                        draggedCard?.id === card.id ? "opacity-50" : ""
                      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
                    />
                  </DragAndDrop>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modals */}

        <Modal
          isOpen={isColumnModalOpen}
          title={editingColumn ? "Edit Column" : "Add Column"}
          handleClose={() => {
            setIsColumnModalOpen(false);
            setEditingColumn(null);
          }}
        >
          <form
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
            className="space-y-4"
          >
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
            <div className="flex justify-end gap-2">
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
            </div>
          </form>
        </Modal>

        <Modal
          isOpen={isCardModalOpen}
          title={editingCard ? "Edit Card" : "Add Card"}
          handleClose={() => {
            setIsCardModalOpen(false);
            setEditingCard(null);
            setActiveColumnId(null);
          }}
        >
          <form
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
            className="space-y-4"
          >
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
            <div className="flex justify-end gap-2">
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
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}

export default App;
