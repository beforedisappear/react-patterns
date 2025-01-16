import { TaskCard } from "./components/TaskCard";
import { Actions } from "./components/Actions";
import { TaskColumn } from "./components/Column";
import { Header } from "./components/Header";
import { Modal } from "./components/Modal";
import { useCards } from "./hooks/use-cards";
import { useColumns } from "./hooks/use-columns";
import { useFilterCards } from "./hooks/use-filter-cards";
import { useUnassignedCards } from "./hooks/use-unasigned-cards";
import { sortByOrder } from "./utils";
import { useFormCard } from "./hooks/use-form-card";
import { UseCardModal } from "./hooks/use-card-modal";
import { useFormColumn } from "./hooks/use-form-column";
import { UseCardDnd } from "./hooks/use-card-dnd";
import { UseColumnDnd } from "./hooks/use-column-dnd";

export const API_BASE_URL = "http://localhost:3001";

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
    deleteCardsByColumnId,
    createCard,
    updateCard,
    deleteCard,
    moveCard,
  } = useCards();

  const { columns, deleteColumn, updateColumn, createColumn, moveColumn } =
    useColumns(deleteCardsByColumnId);

  const { filteredCards, searchQuery, changeSearchQuery } =
    useFilterCards(cards);

  const { unassignedCards, showUnassigned, setShowUnassigned } =
    useUnassignedCards(columns, filteredCards);

  const {
    editingCard,
    addCardClick,
    editCardClick,
    addColumnClick,
    editColumnClick,
    closeCardModal,
    closeColumnModal,
    isCardModalOpen,
    activeColumnId,
    editingColumn,
    isColumnModalOpen,
  } = UseCardModal();

  const { handleCardSubmit, cardFormData, handleInputCardChange } = useFormCard(
    {
      updateCard,
      createCard,
      editingCard,
      activeColumnId,
    },
  );

  const {
    draggedCard,
    handleCardDragEnd,
    handleCardDrop,
    handleCardDragOver,
    handleCardDragStart,
    dragOverCardId,
  } = UseCardDnd(cards, updateCard, moveCard);

  const { columnFormData, handleColumnSubmit, handleInputColumnChange } =
    useFormColumn({ editingColumn, createColumn, updateColumn });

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
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          actions={
            <>
              <button
                onClick={() => addColumnClick()}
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
            </>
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
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
            >
              <TaskColumn
                title={column.title}
                dragHandle={<DragHandle />}
                actions={
                  <Actions
                    onClickDelete={() => deleteColumn(column.id)}
                    onClickEdit={() => editColumnClick(column)}
                  />
                }
                renderContent={(searchQuery) => (
                  <div
                    className={`space-y-2 min-h-[50px] ${
                      draggedCard &&
                      getColumnCards(column.id, searchQuery).length === 0
                        ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                        : ""
                    }`}
                    onDragOver={(e) => handleCardDragOver(e, column.id)}
                    onDrop={(e) => handleCardDrop(e, column.id)}
                  >
                    {getColumnCards(column.id, searchQuery).map((card) => (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={(e) => handleCardDragStart(e, card)}
                        onDragOver={(e) => handleCardDragOver(e, card.id)}
                        onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                        onDragEnd={handleDragEnd}
                        className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                          draggedCard?.id === card.id ? "opacity-50" : ""
                        } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
                      >
                        <TaskCard
                          card={card}
                          dragHandle={<DragHandle />}
                          actions={
                            <Actions
                              onClickDelete={() => deleteCard(card.id)}
                              onClickEdit={() => editCardClick(card)}
                            />
                          }
                        />
                      </div>
                    ))}
                    <button
                      onClick={() => addCardClick(column.id)}
                      className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                    >
                      + Add Card
                    </button>
                  </div>
                )}
              ></TaskColumn>
            </div>
          ))}
          {/* Unassigned Cards */}
          {showUnassigned && (
            <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
              <TaskColumn
                title="Unassigned Cards"
                renderContent={() => (
                  <div className="space-y-2">
                    {unassignedCards.map((card) => (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={(e) => handleCardDragStart(e, card)}
                        className="bg-gray-50 p-3 rounded border border-gray-200"
                      >
                        <TaskCard
                          card={card}
                          dragHandle={<DragHandle />}
                          actions={
                            <Actions
                              onClickDelete={() => deleteCard(card.id)}
                              onClickEdit={() => editCardClick(card)}
                            />
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}
              ></TaskColumn>
            </div>
          )}
        </div>

        {/* Modals */}
        {isColumnModalOpen && (
          <Modal
            title={editingColumn ? "Edit Column" : "Add Column"}
            onClose={() => closeColumnModal()}
          >
            <form
              onSubmit={(e) => {
                handleColumnSubmit(e);
                closeColumnModal();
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
                  value={columnFormData.title}
                  onChange={handleInputColumnChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  required
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => closeColumnModal()}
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
        )}

        {isCardModalOpen && (
          <Modal
            title={editingCard ? "Edit Card" : "Add Card"}
            onClose={() => closeCardModal()}
          >
            <form
              onSubmit={(e) => {
                handleCardSubmit(e);
                closeCardModal();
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
                  value={cardFormData.title}
                  onChange={handleInputCardChange}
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
                  value={cardFormData.description}
                  onChange={handleInputCardChange}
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
                    name="columnId"
                    value={cardFormData.columnId || ""}
                    onChange={handleInputCardChange}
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
                  onClick={() => closeCardModal()}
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
        )}
      </div>
    </div>
  );
}

export default App;
