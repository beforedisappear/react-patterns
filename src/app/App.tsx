import { useEffect, useState } from "react";
import { CardModal } from "../features/todolist/ui/card/card-modal.tsx";
import { useCard } from "../features/todolist/model/use-card.ts";
import { TitleInput } from "../shared/ui/title-input.tsx";
import { DescriptionArea } from "../shared/ui/description-area.tsx";
import { ColumnsSelect } from "../features/todolist/ui/column/columns-select.tsx";
import { useColumn } from "../features/todolist/model/use-column.ts";
import { useUnassigned } from "../features/todolist/model/use-unassigned.ts";
import { sortByOrder } from "../shared/lib/data.ts";
import { ColumnSearch } from "../features/todolist/ui/column/column-search.tsx";
import { Toolbar } from "../features/todolist/ui/toolbar.tsx";
import { ColumnHeader } from "../features/todolist/ui/column/column-header.tsx";
import { CardContent } from "../features/todolist/ui/card/card-content.tsx";
import { Unassigned } from "../features/todolist/ui/column/unassigned.tsx";
import { ColumnModal } from "../features/todolist/ui/column/column-modal.tsx";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const { setShowUnassigned, showUnassigned } = useUnassigned();

  const {
    columns,
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    columnTitle,
    setColumnTitle,
    columnSearchQueries,
    setColumnSearchQueries,
    fetchColumns,
    deleteColumn,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragStart,
    dragOverColumnId,
    setDraggedColumn,
    setDragOverColumnId,
    handleEditColumn,
    handleColumnSubmit,
  } = useColumn();

  const {
    cardDescription,
    cardColumnId,
    cardTitle,
    cards,
    editingCard,
    isCardModalOpen,
    deleteCard,
    setCards,
    setCardDescription,
    setCardColumnId,
    setCardTitle,
    fetchCards,
    dragOverCardId,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragStart,
    setDraggedCard,
    setDragOverCardId,
    handleCardSubmit,
    handleStartAddCard,
    draggedCard,
    handleCloseCardModal,
    handleEditCard,
  } = useCard();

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

  const handleDeleteColumn = async (id: string) => {
    await deleteColumn(id);
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumnId(null);
    setDraggedCard(null);
    setDragOverCardId(null);
  };

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Toolbar
          setIsColumnModalOpen={setIsColumnModalOpen}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showUnassigned={showUnassigned}
          setShowUnassigned={setShowUnassigned}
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
              <ColumnHeader
                column={column}
                handleEditColumn={handleEditColumn}
                handleDeleteColumn={handleDeleteColumn}
              />
              <ColumnSearch
                className={"mb-4"}
                value={columnSearchQueries}
                columnId={column.id}
                setValue={setColumnSearchQueries}
              />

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
                    <CardContent
                      card={card}
                      handleEditCard={handleEditCard}
                      deleteCard={deleteCard}
                    />
                  </div>
                ))}
                <button
                  onClick={() => handleStartAddCard(column.id)}
                  className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
                >
                  + Add Card
                </button>
              </div>
            </div>
          ))}

          {showUnassigned && (
            <Unassigned
              columns={columns}
              filteredCards={filteredCards}
              handleCardDragStart={handleCardDragStart}
              cardContent={(card) => (
                <CardContent
                  card={card}
                  handleEditCard={handleEditCard}
                  deleteCard={deleteCard}
                />
              )}
            />
          )}
        </div>

        {isColumnModalOpen && (
          <ColumnModal
            editingColumn={editingColumn}
            handleEditColumn={handleEditColumn}
            onSubmit={handleColumnSubmit}
            titleInput={
              <TitleInput title={columnTitle} onChange={setColumnTitle} />
            }
          />
        )}

        {isCardModalOpen && (
          <CardModal
            editingCard={editingCard}
            onClose={handleCloseCardModal}
            onSubmit={handleCardSubmit}
            titleInput={
              <TitleInput title={cardTitle} onChange={setCardTitle} />
            }
            description={
              <DescriptionArea
                description={cardDescription}
                onChange={setCardDescription}
              />
            }
            columnsSelect={
              <ColumnsSelect
                columns={columns}
                cardColumnId={cardColumnId}
                onChange={setCardColumnId}
              />
            }
          />
        )}
      </div>
    </div>
  );
}

export default App;
