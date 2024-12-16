import { useState, useEffect } from "react";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

interface Column {
  id: string;
  title: string;
  order: number;
}

interface GlobalStats {
  totalCards: number;
  cardsPerColumn: Record<string, number>;
  averageCardsPerColumn: number;
  columnsCount: number;
  unassignedCards: number;
  searchMatchCount: number;
}

const API_BASE_URL = "http://localhost:3001";

function App() {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  const fetchCards = async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json();
    setCards(data);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: Math.random().toString(36).substr(2, 4),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: Math.random().toString(36).substr(2, 4),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order }),
    });
    const updatedCard = await response.json();
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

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

  const stats = ((): GlobalStats => {
    const assignedCards = cards.filter((card) => card.columnId !== null);
    const unassignedCards = cards.filter((card) => card.columnId === null);
    const cardsPerColumn: Record<string, number> = {};

    columns.forEach((column) => {
      cardsPerColumn[column.title] = cards.filter(
        (card) => card.columnId === column.id,
      ).length;
    });

    return {
      totalCards: cards.length,
      cardsPerColumn,
      averageCardsPerColumn: columns.length
        ? assignedCards.length / columns.length
        : 0,
      columnsCount: columns.length,
      unassignedCards: unassignedCards.length,
      searchMatchCount: filteredCards.length,
    };
  })();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex flex-col">
          <h2 className="text-xl font-semibold mb-4">Project Statistics</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-lg font-medium text-blue-900">
                {stats.totalCards}
              </div>
              <div className="text-sm text-blue-700">Total Cards</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-lg font-medium text-green-900">
                {stats.averageCardsPerColumn.toFixed(1)}
              </div>
              <div className="text-sm text-green-700">
                Average Cards per Column
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-lg font-medium text-purple-900">
                {stats.columnsCount}
              </div>
              <div className="text-sm text-purple-700">Total Columns</div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="text-lg font-medium text-indigo-900">
                {stats.unassignedCards}
              </div>
              <div className="text-sm text-indigo-700">Unassigned Cards</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-gray-900 mb-2">
                Cards per Column
              </div>
              <div className="space-y-1">
                {Object.entries(stats.cardsPerColumn).map(([column, count]) => (
                  <div key={column} className="flex justify-between text-sm">
                    <span className="text-gray-600">{column}:</span>
                    <span className="font-medium text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>
            {searchQuery && (
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-lg font-medium text-yellow-900">
                  {stats.searchMatchCount}
                </div>
                <div className="text-sm text-yellow-700">Search Matches</div>
              </div>
            )}
          </div>
        </div>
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
              className="bg-white rounded-lg shadow-md p-4 min-w-[300px]"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">{column.title}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingColumn(column);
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

              <div className="space-y-2">
                {getColumnCards(column.id).map((card) => (
                  <div
                    key={card.id}
                    className="bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px]"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{card.title}</h3>
                        <p className="text-sm text-gray-600">
                          {card.description}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Order: {card.order}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingCard(card);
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
                    setActiveColumnId(column.id);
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
                  filteredCards.filter((card) => card.columnId === null),
                ).map((card) => (
                  <div
                    key={card.id}
                    className="bg-gray-50 p-3 rounded border border-gray-200"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{card.title}</h3>
                        <p className="text-sm text-gray-600">
                          {card.description}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Order: {card.order}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingCard(card);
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
                  const formData = new FormData(e.currentTarget);
                  const title = formData.get("title") as string;
                  const order = editingColumn
                    ? parseInt(formData.get("order") as string) || 0
                    : columns.length;

                  if (editingColumn) {
                    updateColumn(editingColumn.id, title, order);
                  } else {
                    createColumn(title);
                  }

                  setIsColumnModalOpen(false);
                  setEditingColumn(null);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingColumn?.title}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                  />
                </div>
                {editingColumn && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Order
                    </label>
                    <input
                      type="number"
                      name="order"
                      defaultValue={editingColumn.order}
                      min="0"
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>
                )}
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
                  const formData = new FormData(e.currentTarget);
                  const title = formData.get("title") as string;
                  const description = formData.get("description") as string;
                  const columnId = editingCard
                    ? (formData.get("columnId") as string) || null
                    : activeColumnId;
                  const order = editingCard
                    ? parseInt(formData.get("order") as string) || 0
                    : cards.filter((card) => card.columnId === columnId).length;

                  if (editingCard) {
                    updateCard(
                      editingCard.id,
                      title,
                      description,
                      columnId,
                      order,
                    );
                  } else if (activeColumnId) {
                    createCard(activeColumnId, title, description);
                  }

                  setIsCardModalOpen(false);
                  setEditingCard(null);
                  setActiveColumnId(null);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingCard?.title}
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
                    name="description"
                    defaultValue={editingCard?.description}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    rows={3}
                    required
                  />
                </div>
                {editingCard && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Column
                      </label>
                      <select
                        name="columnId"
                        defaultValue={editingCard.columnId || ""}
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Order
                      </label>
                      <input
                        type="number"
                        name="order"
                        defaultValue={editingCard.order}
                        min="0"
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </>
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
      </div>
    </div>
  );
}

export default App;
