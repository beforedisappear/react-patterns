import { useGodHook } from "./model/use-god-hook.ts";
import { useBoardRepository } from "./model/use-board-repository.ts";

import { Button } from "./ui/button.tsx";
import { SearchInput } from "./ui/search-input.tsx";
import { DragHandle } from "./ui/drag-handle.tsx";
import { Layout } from "./ui/layout.tsx";
import { DraggableCardInner } from "./ui/draggable-card-inner.tsx";
import { UnassignedCardsColumn } from "./ui/unassigned-cards-column.tsx";
import {
  DraggableWrapper1,
  DraggableWrapper2,
} from "./ui/draggable-wrappers.tsx";
import { useDraggableColumn } from "./model/use-draggable-column.ts";
import { useDraggableCard } from "./model/use-draggable-card.ts";

function App() {
  const {
    columns,
    updateColumn,
    updateCard,
    cards,
    deleteCard,
    createCard,
    createColumn,
    deleteColumn,
    setColumns,
    setCards,
  } = useBoardRepository();

  const {
    setIsColumnModalOpen,
    setShowUnassigned,
    showUnassigned,
    setSearchQuery,
    searchQuery,
    sortedColumns,
    setEditingColumn,
    columnSearchQueries,
    setColumnSearchQueries,
    getColumnCards,
    setEditingCard,
    setIsCardModalOpen,
    setActiveColumnId,
    filteredCards,
    isColumnModalOpen,
    editingColumn,
    columnTitle,
    setColumnTitle,
    isCardModalOpen,
    editingCard,
    cardColumnId,
    activeColumnId,
    cardTitle,
    cardDescription,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
  } = useGodHook({ columns, cards });

  const {
    dragOverColumnId,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    handleColumnDragEnd,
  } = useDraggableColumn({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragEnd,
  } = useDraggableCard({ cards, updateCard, setCards });

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  return (
    <>
      <Layout
        actions={
          <>
            <Button onClick={() => setIsColumnModalOpen(true)}>
              Add Column
            </Button>
            <Button
              onClick={() => setShowUnassigned(!showUnassigned)}
              variant={showUnassigned ? "outline" : "secondary"}
            >
              {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
            </Button>
          </>
        }
        search={
          <SearchInput
            size={"md"}
            placeholder={"Search cards..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
      >
        <>
          {sortedColumns.map((column) => (
            <div
              key={column.id}
              draggable
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="cursor-grab active:cursor-grabbing">
                    <DragHandle />
                  </div>
                  <h2 className="text-lg font-semibold">{column.title}</h2>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      setEditingColumn(column);
                      setIsColumnModalOpen(true);
                    }}
                    variant={"flat-neutral"}
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => deleteColumn(column.id)}
                    variant={"flat-destructive"}
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <div className="mb-4">
                <SearchInput
                  size={"sm"}
                  placeholder="Search in column..."
                  value={columnSearchQueries[column.id] || ""}
                  onChange={(e) =>
                    setColumnSearchQueries((prev) => ({
                      ...prev,
                      [column.id]: e.target.value,
                    }))
                  }
                />
              </div>

              <div
                className={`space-y-2 min-h-[50px] ${
                  draggedCard && getColumnCards(column.id).length === 0
                    ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                    : ""
                }`}
                onDragOver={(e) => handleCardDragOver(e, column.id)}
                onDrop={(e) => handleCardDrop(e, column.id)}
              >
                {getColumnCards(column.id).map((card) => (
                  <DraggableWrapper1
                    key={card.id}
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    onDragEnd={handleDragEnd}
                    isDragged={draggedCard?.id === card.id}
                    isDraggedOver={dragOverCardId === card.id}
                  >
                    <DraggableCardInner
                      onEdit={() => {
                        setEditingCard(card);
                        setIsCardModalOpen(true);
                      }}
                      onDelete={() => deleteCard(card.id)}
                      card={card}
                    />
                  </DraggableWrapper1>
                ))}
                <Button
                  onClick={() => {
                    setActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
                  variant={"flat-neutral"}
                  size={"sm"}
                  className="w-full text-left mt-2"
                >
                  + Add Card
                </Button>
              </div>
            </div>
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <UnassignedCardsColumn
              cards={filteredCards}
              columns={columns}
              renderCard={(card) => (
                <DraggableWrapper2
                  onDragStart={(e) => handleCardDragStart(e, card)}
                >
                  <DraggableCardInner
                    card={card}
                    onDelete={() => deleteCard(card.id)}
                    onEdit={() => {
                      setEditingCard(card);
                      setIsCardModalOpen(true);
                    }}
                  />
                </DraggableWrapper2>
              )}
            />
          )}
        </>
      </Layout>

      {/* Modals */}
      {isColumnModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {editingColumn ? "Edit Column" : "Add Column"}
              </h2>
              <button
                onClick={() => {
                  setIsColumnModalOpen(false);
                  setEditingColumn(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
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
          </div>
        </div>
      )}

      {isCardModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {editingCard ? "Edit Card" : "Add Card"}
              </h2>
              <button
                onClick={() => {
                  setIsCardModalOpen(false);
                  setEditingCard(null);
                  setActiveColumnId(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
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
          </div>
        </div>
      )}
    </>
  );
}

export default App;
