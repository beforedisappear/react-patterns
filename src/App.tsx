import { useState, useEffect } from "react";
import { Cards } from "./components/card";
import { ColumnModal } from "./components/column-modal";
import { CardModal } from "./components/card-modal";
import { Column } from "./components/column";
import { CardItem } from "./components/card-item";
import { Header } from "./components/header";
import { sortByOrder } from "./shared/utils/sort-by-order";
import { useDragAndDropColumn } from "./hooks/use-dragAndDrop-column";
import { useCards } from "./hooks/use-card";
import { useColumn } from "./hooks/useColumn";
import { useDragAndDropCard } from "./hooks/use-dragAndDrop-card";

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

function App() {
  const { cards, setCards, fetchCards, createCard, updateCard, deleteCard } =
    useCards();

  const {
    columns,
    setColumns,
    fetchColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  } = useColumn(cards, setCards);

  const {
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleDragEndColumn,
    dragOverColumnId,
  } = useDragAndDropColumn(columns, setColumns);

  const {
    dragOverCardId,
    draggedCard,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleDragEnd,
  } = useDragAndDropCard(cards, updateCard, setCards);

  const [searchQuery, setSearchQuery] = useState("");
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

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

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(columns);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          setIsColumnModalOpen={setIsColumnModalOpen}
          setShowUnassigned={setShowUnassigned}
          setSearchQuery={setSearchQuery}
          showUnassigned={showUnassigned}
          searchQuery={searchQuery}
        />
        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <Column
              handleColumnDragStart={handleColumnDragStart}
              handleColumnDragOver={handleColumnDragOver}
              handleColumnDrop={handleColumnDrop}
              handleDragEnd={handleDragEndColumn}
              setEditingColumn={setEditingColumn}
              setIsColumnModalOpen={setIsColumnModalOpen}
              deleteColumn={deleteColumn}
              handleCardDragOver={handleCardDragOver}
              handleCardDrop={handleCardDrop}
              setActiveColumnId={setActiveColumnId}
              setIsCardModalOpen={setIsCardModalOpen}
              column={column}
              dragOverColumnId={dragOverColumnId}
              draggedCard={draggedCard}
              filteredCards={filteredCards}
              renderCadrs={(card) => (
                <Cards
                  handleCardDragStart={handleCardDragStart}
                  handleCardDragOver={handleCardDragOver}
                  handleCardDrop={handleCardDrop}
                  handleDragEnd={handleDragEnd}
                  card={card}
                  column={column}
                  draggedCard={draggedCard}
                  dragOverCardId={dragOverCardId}
                  renderCardItem={(card) => (
                    <CardItem
                      setEditingCard={setEditingCard}
                      setIsCardModalOpen={setIsCardModalOpen}
                      deleteCard={deleteCard}
                      card={card}
                    />
                  )}
                />
              )}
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
                    <CardItem
                      setEditingCard={setEditingCard}
                      setIsCardModalOpen={setIsCardModalOpen}
                      deleteCard={deleteCard}
                      card={card}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modals */}
        {isColumnModalOpen && (
          <ColumnModal
            editingColumn={editingColumn}
            setIsColumnModalOpen={setIsColumnModalOpen}
            setEditingColumn={setEditingColumn}
            updateColumn={updateColumn}
            createColumn={createColumn}
            setColumnTitle={setColumnTitle}
            columnTitle={columnTitle}
          />
        )}

        {isCardModalOpen && (
          <CardModal
            editingCard={editingCard}
            setEditingCard={setEditingCard}
            setActiveColumnId={setActiveColumnId}
            updateCard={updateCard}
            setCardTitle={setCardTitle}
            setCardDescription={setCardDescription}
            setCardColumnId={setCardColumnId}
            createCard={createCard}
            cardColumnId={cardColumnId}
            activeColumnId={activeColumnId}
            cardDescription={cardDescription}
            cardTitle={cardTitle}
            columns={columns}
            setIsCardModalOpen={setIsCardModalOpen}
          />
        )}
      </div>
    </div>
  );
}

export default App;
