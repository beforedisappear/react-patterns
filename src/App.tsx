import {
  Card,
  CardModal,
  Column,
  ColumnModal,
  ControlButtons,
  Header,
  UnassignedCards,
} from "./components";

import {
  useCardModal,
  useCards,
  useColumnModal,
  useColumns,
  useDragCard,
  useDragColumn,
  useFilterCards,
  useUnassignedCards,
} from "./hooks";

import { sortByOrder } from "./utils";

function App() {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();

  const { searchQuery, filteredCards, setSearchQuery, getColumnCards } =
    useFilterCards(cards);

  const { showUnassignedCards, setShowUnassignedCards } = useUnassignedCards();

  const { columns, setColumns, createColumn, updateColumn, deleteColumn } =
    useColumns(cards, setCards);

  const {
    isCardModalOpen,
    editingCard,
    cardTitle,
    cardDescription,
    cardColumnId,
    setIsCardModalOpen,
    setActiveColumnId,
    setEditingCard,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    handleSubmitCardModalForm,
  } = useCardModal(createCard, updateCard);

  const {
    isColumnModalOpen,
    editingColumn,
    columnTitle,
    setIsColumnModalOpen,
    setEditingColumn,
    setColumnTitle,
    handleSubmitColumnModalForm,
  } = useColumnModal(createColumn, updateColumn);

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragEnd,
  } = useDragCard(cards, setCards, updateCard);

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragEnd,
  } = useDragColumn(columns, setColumns);

  const handleDragEnd = () => {
    handleColumnDragEnd();
    handleCardDragEnd();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          searchQuery={searchQuery}
          showUnassigned={showUnassignedCards}
          setSearchQuery={setSearchQuery}
          setShowUnassigned={setShowUnassignedCards}
          setIsColumnModalOpen={setIsColumnModalOpen}
        />
        <div className="flex gap-4 overflow-x-auto">
          {sortByOrder(columns).map((column) => (
            <Column
              key={column.id}
              title={column.title}
              isAddCardButtonBordered={
                !!draggedCard && getColumnCards(column.id).length === 0
              }
              isDraggble={true}
              isDragOver={dragOverColumnId === column.id}
              handleCardDragOver={(e) => handleCardDragOver(e, column.id)}
              handleCardDrop={(e) => handleCardDrop(e, column.id)}
              handleDragStart={(e) => handleColumnDragStart(e, column)}
              handleDragOver={(e) => handleColumnDragOver(e, column.id)}
              handleDrop={(e) => handleColumnDrop(e, column.id)}
              handleDragEnd={handleDragEnd}
              handleAddCard={() => {
                setActiveColumnId(column.id);
                setIsCardModalOpen(true);
              }}
              butttons={
                <ControlButtons
                  handleEdit={() => {
                    setEditingColumn(column);
                    setIsColumnModalOpen(true);
                  }}
                  handleDelete={() => deleteColumn(column.id)}
                />
              }
              renderCards={(searchValue: string) =>
                getColumnCards(column.id, searchValue).map((card) => (
                  <Card
                    key={card.id}
                    title={card.title}
                    description={card.description}
                    isDragged={draggedCard?.id === card.id}
                    isDragOver={dragOverCardId === card.id}
                    handleDragStart={(e) => handleCardDragStart(e, card)}
                    handleDragOver={(e) => handleCardDragOver(e, card.id)}
                    handleDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    handleDragEnd={handleDragEnd}
                    butttons={
                      <ControlButtons
                        small
                        handleEdit={() => {
                          setEditingCard(card);
                          setIsCardModalOpen(true);
                        }}
                        handleDelete={() => deleteCard(card.id)}
                      />
                    }
                  />
                ))
              }
            />
          ))}

          {/* Unassigned Cards */}
          {showUnassignedCards && (
            <UnassignedCards
              cards={sortByOrder(
                filteredCards.filter(
                  (card) =>
                    card.columnId === null ||
                    columns.every((col) => col.id !== card.columnId),
                ),
              ).map((card) => (
                <Card
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  handleDragStart={(e) => handleCardDragStart(e, card)}
                  butttons={
                    <ControlButtons
                      small
                      handleEdit={() => {
                        setEditingCard(card);
                        setIsCardModalOpen(true);
                      }}
                      handleDelete={() => deleteCard(card.id)}
                    />
                  }
                />
              ))}
            />
          )}
        </div>

        {/* Modals */}
        {isColumnModalOpen && (
          <ColumnModal
            columnTitle={columnTitle}
            editingColumn={editingColumn}
            setColumnTitle={setColumnTitle}
            handleSubmit={handleSubmitColumnModalForm}
            handleClose={() => {
              setIsColumnModalOpen(false);
              setEditingColumn(null);
            }}
          />
        )}

        {isCardModalOpen && (
          <CardModal
            cardTitle={cardTitle}
            cardDescription={cardDescription}
            cardColumnId={cardColumnId}
            columns={columns}
            editingCard={editingCard}
            setCardTitle={setCardTitle}
            setCardDescription={setCardDescription}
            setCardColumnId={setCardColumnId}
            handleSubmit={handleSubmitCardModalForm}
            handleClose={() => {
              setIsCardModalOpen(false);
              setEditingCard(null);
              setActiveColumnId(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
