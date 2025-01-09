import { useState, useEffect } from "react";
import { useDnd } from "./hooks/use-dnd";
import { Column, useColumns } from "./hooks/use-columns";
import { Card, useCards } from "./hooks/use-cards";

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
  const {
    cards,
    editingCard,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    selectEditingCard,
  } = useCards();

  const {
    columns,
    editingColumn,
    activeColumnId,
    createColumn,
    updateColumn,
    deleteColumn,
    moveColumns,
    selectEditingColumn,
    selectActiveColumnId,
  } = useColumns({
    moveCardsToUnassignedColumn,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  const dnd = useDnd();

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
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

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    dnd.selectDraggedColumn(column);
    console.log("column start", column);

    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, overColumnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (dnd.draggedColumn && dnd.draggedColumn.id !== overColumnId) {
      dnd.selectDragOverColumnId(overColumnId);
      console.log("column over", overColumnId);
    }
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.effectAllowed = "move";

    if (!dnd.draggedColumn || dnd.draggedColumn.id === targetColumnId) {
      dnd.resetDnd();
      return;
    }

    await moveColumns(dnd.draggedColumn.id, targetColumnId);
    dnd.resetDnd();
  };
  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    dnd.selectDraggedCard(card);
  };

  const handleCardDragOver = (
    e: React.DragEvent,

    overCardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (dnd.draggedCard) {
      if (overCardId && dnd.draggedCard.id !== overCardId) {
        dnd.selectDragOverCardId(overCardId);
      }
      e.dataTransfer.dropEffect = "move";
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId: string | null,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!dnd.draggedCard) {
      dnd.selectDragOverCardId(null);
      return;
    }

    // If dropping on the same card, do nothing
    if (targetCardId === dnd.draggedCard.id) {
      dnd.selectDragOverCardId(null);
      return;
    }

    // If dropping in the same column and position, do nothing
    if (
      targetColumnId === dnd.draggedCard.columnId &&
      targetCardId === dnd.draggedCard.id
    ) {
      dnd.selectDragOverCardId(null);
      return;
    }

    moveCards(dnd.draggedCard, targetCardId, targetColumnId);

    dnd.resetDnd();
  };

  const handleDragEnd = () => {
    dnd.resetDnd();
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
            <div
              key={column.id}
              draggable
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dnd.dragOverColumnId === column.id
                  ? "border-2 border-blue-500"
                  : ""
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
                  <button
                    onClick={() => {
                      selectEditingColumn(column);
                      setIsColumnModalOpen(true);
                    }}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteColumn(column.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search in column..."
                  value={columnSearchQueries[column.id] || ""}
                  onChange={(e) =>
                    setColumnSearchQueries((prev) => ({
                      ...prev,
                      [column.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div
                className={`space-y-2 min-h-[50px] ${
                  dnd.draggedCard && getColumnCards(column.id).length === 0
                    ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                    : ""
                }`}
                onDragOver={(e) => handleCardDragOver(e, column.id)}
                onDrop={(e) => handleCardDrop(e, column.id, null)}
              >
                {getColumnCards(column.id).map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    onDragEnd={handleDragEnd}
                    className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                      dnd.draggedCard?.id === card.id ? "opacity-50" : ""
                    } ${dnd.dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <div className="cursor-grab active:cursor-grabbing mt-1">
                          <DragHandle />
                        </div>
                        <div>
                          <h3 className="font-medium">{card.title}</h3>
                          <p className="text-sm text-gray-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            selectEditingCard(card);
                            setIsCardModalOpen(true);
                          }}
                          className="text-gray-600 hover:text-gray-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteCard(card.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    selectActiveColumnId(column.id);
                    setIsCardModalOpen(true);
                  }}
                  className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                >
                  + Add Card
                </button>
              </div>
            </div>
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
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    className="bg-gray-50 p-3 rounded border border-gray-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <div className="cursor-grab active:cursor-grabbing mt-1">
                          <DragHandle />
                        </div>
                        <div>
                          <h3 className="font-medium">{card.title}</h3>
                          <p className="text-sm text-gray-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            selectEditingCard(card);
                            setIsCardModalOpen(true);
                          }}
                          className="text-gray-600 hover:text-gray-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteCard(card.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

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
                    selectEditingColumn(null);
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
                  selectEditingColumn(null);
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
                      selectEditingColumn(null);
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
                    selectEditingCard(null);
                    selectActiveColumnId(null);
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
                  selectEditingCard(null);
                  selectActiveColumnId(null);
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
                      selectEditingCard(null);
                      selectActiveColumnId(null);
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
      </div>
    </div>
  );
}

export default App;
