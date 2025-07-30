import { ActionButtons } from "./components/ActionButtons";
import { Search } from "./components/Search";
import { Column } from "./components/Column";
import { ColumnCard } from "./components/ColumnCard";
import { Modal } from "./components/Modal";
import { Form } from "./components/Form";
import { sortByOrder } from "./lib/sortByOrder";
import { DragHandle } from "./components/DragHandle";
import { useColumns } from "./hooks/useColumns";
import { useCards } from "./hooks/useCards";
import { useDragColumn } from "./hooks/useDragColumn";
import { useDragCard } from "./hooks/useDragCard";
import { useUnassigned } from "./hooks/useUnassigned";
import { useFilter } from "./hooks/useFilter";
import { useCardModal } from "./hooks/useCardModal";
import { useColumnModal } from "./hooks/useColumnModal";

function App() {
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

  const { showUnassigned, setShowUnassigned } = useUnassigned();

  const {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  } = useFilter({ cards, columns });

  const {
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
    isCardModalOpen,
    setIsCardModalOpen,
    editingCard,
    setEditingCard,
    activeColumnId,
    setActiveColumnId,
  } = useCardModal();

  const {
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
  } = useColumnModal();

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
                <Search value={value} onChange={onChange} />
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

        <Modal
          isOpen={isColumnModalOpen}
          title={editingColumn ? "Edit Column" : "Add Column"}
          onClose={() => {
            setIsColumnModalOpen(false);
            setEditingColumn(null);
          }}
        >
          <Form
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
            onCancel={() => {
              setIsColumnModalOpen(false);
              setEditingColumn(null);
            }}
            title={editingColumn ? "Edit Column" : "Add Column"}
            value={columnTitle}
            onChange={(e) => setColumnTitle(e.target.value)}
          />
        </Modal>

        <Modal
          isOpen={isCardModalOpen}
          title={editingCard ? "Edit Card" : "Add Card"}
          onClose={() => {
            setIsCardModalOpen(false);
            setEditingCard(null);
            setActiveColumnId(null);
          }}
        >
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              const columnId = editingCard ? cardColumnId : activeColumnId;

              if (editingCard) {
                updateCard({
                  ...editingCard,
                  title: cardTitle,
                  description: cardDescription,
                  columnId: columnId === "" ? null : columnId,
                });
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
            onCancel={() => {
              setIsCardModalOpen(false);
              setEditingCard(null);
              setActiveColumnId(null);
            }}
            title={editingCard ? "Edit Card" : "Add Card"}
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
          >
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
          </Form>
        </Modal>
      </div>
    </div>
  );
}

export default App;
