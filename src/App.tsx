import { useState, useEffect, useMemo } from "react";
import { Card } from "./components/Card";
import { ColumnLayout } from "./components/ColumnLayout";
import { SearchList } from "./components/SearchList";
import { ColumnCards } from "./components/ColumnCards";
import { ColumnsLayout } from "./components/ColumnsLayout";
import { HeaderLayout } from "./components/HeaderLayout";
import { HeaderActions } from "./components/HeaderActions";
import { HeaderSearch } from "./components/HeaderSearch";
import { useCards } from "./hooks/useCards";
import { useColumns } from "./hooks/useColumns";
import { useColumnDragAndDrop } from "./hooks/useColumnDragAndDrop";
import { useCardDragAndDrop } from "./hooks/useCardDragAndDrop";
import { useUnassignedCards } from "./hooks/useUnassignedCards";
import { sortByOrder } from "./shared/utils";
import { useModals } from "./hooks/useModals";
import { RootLayout } from "./components/RootLayout";

const UNASSIGNED_COLUMN_ID = "unassigned";

function App() {
  const {
    cards,
    updateCard,
    createCard,
    fetchCards,
    deleteCard,
    onDeleteColumn,
  } = useCards();
  const { columns, fetchColumns, deleteColumn, updateColumn, createColumn } =
    useColumns(onDeleteColumn);

  const { editCard, addCard, editColumn, addColumn } = useModals();

  const { showUnassigned, setShowUnassigned } = useUnassignedCards();

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragEnd,
  } = useColumnDragAndDrop(columns, (info) => updateColumn(info));

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragEnd,
  } = useCardDragAndDrop(cards, (info) => updateCard(info));

  const [searchQuery, setSearchQuery] = useState("");

  const filteredCards = useMemo(
    () =>
      cards.filter(
        (card) =>
          card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          card.description.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [cards, searchQuery],
  );

  const sortedColumns = useMemo(() => sortByOrder(columns), [columns]);

  return (
    <>
      <RootLayout
        header={
          <HeaderLayout
            actions={
              <HeaderActions
                onAddColumnClick={() => addColumn.action(columns.length)}
                onShowUnassignedClick={() => setShowUnassigned(!showUnassigned)}
                showUnassigned={showUnassigned}
              />
            }
            search={
              <HeaderSearch
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            }
          />
        }
        main={
          <ColumnsLayout>
            {sortedColumns.map((column) => (
              <ColumnLayout
                key={column.id}
                column={column}
                onColumnDragStart={handleColumnDragStart}
                onColumnDragOver={handleColumnDragOver}
                onColumnDrop={handleColumnDrop}
                onDragEnd={handleColumnDragEnd}
                onEditColumnButtonClick={editColumn.action}
                onDeleteColumnButtonClick={deleteColumn}
                isDragOver={dragOverColumnId === column.id}
                draggable
                editable
              >
                <SearchList
                  cards={sortByOrder(
                    filteredCards.filter((card) => card.columnId === column.id),
                  )}
                  renderCards={(cards) => (
                    <ColumnCards
                      cards={cards}
                      onCardDragOver={handleCardDragOver}
                      onCardDrop={handleCardDrop}
                      draggedCard={draggedCard}
                      onAddCardButtonClick={addCard.action}
                      editable
                      columnId={column.id}
                      renderCard={(card) => (
                        <Card
                          key={card.id}
                          card={card}
                          onDragStart={handleCardDragStart}
                          onDragOver={handleCardDragOver}
                          onDrop={handleCardDrop}
                          isDragging={draggedCard?.id === card.id}
                          isDragOver={dragOverCardId === card.id}
                          onEditButtonClick={editCard.action}
                          onDeleteButtonClick={deleteCard}
                          onDragEnd={handleCardDragEnd}
                          restrictedWidth={true}
                        />
                      )}
                    />
                  )}
                />
              </ColumnLayout>
            ))}

            {showUnassigned && (
              <ColumnLayout
                column={{
                  id: UNASSIGNED_COLUMN_ID,
                  title: "Unassigned",
                  order: 0,
                }}
                isDragOver={dragOverColumnId === UNASSIGNED_COLUMN_ID}
              >
                <ColumnCards
                  cards={sortByOrder(
                    filteredCards.filter(
                      (card) =>
                        card.columnId === null ||
                        columns.every((col) => col.id !== card.columnId),
                    ),
                  )}
                  columnId={UNASSIGNED_COLUMN_ID}
                  renderCard={(card) => (
                    <Card
                      key={card.id}
                      card={card}
                      onDragStart={handleCardDragStart}
                      onEditButtonClick={editCard.action}
                      onDeleteButtonClick={deleteCard}
                      restrictedWidth
                    />
                  )}
                />
              </ColumnLayout>
            )}
          </ColumnsLayout>
        }
      />
      {editCard.render(updateCard, columns)}
      {addCard.render((newCard) =>
        createCard({
          ...newCard,
          order: cards.filter((card) => card.columnId === newCard.columnId)
            .length,
        }),
      )}
      {editColumn.render(updateColumn)}
      {addColumn.render(createColumn)}
    </>
  );
}

export default App;
