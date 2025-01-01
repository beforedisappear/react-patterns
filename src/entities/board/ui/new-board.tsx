import { useCardModal } from '../hooks/use-card-modal';
import { useCards } from '../hooks/use-cards';
import { useColumnModal } from '../hooks/use-column-modal';
import { useColumns } from '../hooks/use-columns';
import { Board } from './board';
import { BoardHeader } from './header';
import { CardModal } from './card-modal';
import { ColumnModal } from './column-modal';
import { useFilteredCards } from '../hooks/use-filtered-cards';
import { sortByOrder } from '../lib/sort-by-order';
import { Column } from './column';
import { getColumnCards } from '../lib/get-column-cards';
import { Card } from './card';
import { useUnassigned } from '../hooks/use-unassigned';

export const NewBoard = () => {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();

  const { columns, setColumns, createColumn, updateColumn, deleteColumn } =
    useColumns({
      setCards,
    });

  const {
    cardColumnId,
    cardDescription,
    cardTitle,
    editingCard,
    handleCardModalOpenChange,
    handleSubmit,
    isCardModalOpen,
    setActiveColumnId,
    setCardColumnId,
    setCardDescription,
    setCardTitle,
    setEditingCard,
  } = useCardModal({
    createCard,
    updateCard,
  });

  const {
    columnTitle,
    isColumnModalOpen,
    setColumnTitle,
    setIsColumnModalOpen,
    handleColumnModalSubmit,
    editingColumn,
    setEditingColumn,
  } = useColumnModal({ createColumn, updateColumn });

  const { filteredCards, searchQuery, setSearchQuery } = useFilteredCards({
    cards,
  });

  const { showUnassigned, toggleUnassigned, unassigned } = useUnassigned({
    cards,
    columns,
  });

  const sortedColumns = sortByOrder(columns);

  return (
    <Board
      header={
        <BoardHeader
          toggleUnassigned={toggleUnassigned}
          showUnassigned={showUnassigned}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          onAddColClick={() => setIsColumnModalOpen(true)}
        />
      }
      columns={
        <>
          {sortedColumns.map((column) => (
            <Column
              key={column.id}
              title={<Column.Title>{column.title}</Column.Title>}
              cards={getColumnCards(column.id, filteredCards)}
              renderCard={(card) => (
                <Card
                  key={column.id}
                  card={card}
                  actions={
                    <Card.Actions
                      onDeleteClick={() => deleteCard(card.id)}
                      onEditClick={() => {
                        setEditingCard(card);
                        handleCardModalOpenChange(true);
                      }}
                    />
                  }
                />
              )}
              renderSearch={({ searchQuery, setSearchQuery }) => (
                <Column.Search
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              )}
              addCard={
                <Column.AddCardButton
                  onClick={() => {
                    setActiveColumnId(column.id);
                    handleCardModalOpenChange(true);
                  }}
                />
              }
              actions={
                <Column.Actions
                  onEditClick={() => {
                    setEditingColumn(column);
                    setIsColumnModalOpen(true);
                  }}
                  onDeleteClick={() => {
                    deleteColumn(column.id);
                  }}
                />
              }
            />
          ))}
          {showUnassigned && (
            <Column
              title={<Column.Title>Unassigned</Column.Title>}
              cards={unassigned}
              renderCard={(c) => <Card key={c.id} card={c} />}
            />
          )}
        </>
      }
      modals={
        <>
          <ColumnModal
            open={isColumnModalOpen}
            editingColumn={editingColumn}
            onSubmit={handleColumnModalSubmit}
            setColumnTitle={setColumnTitle}
            columnTitle={columnTitle}
            onOpenChange={setIsColumnModalOpen}
          />
          <CardModal
            columns={columns}
            open={isCardModalOpen}
            editingCard={editingCard}
            onSubmit={handleSubmit}
            onOpenChange={handleCardModalOpenChange}
            cardTitle={cardTitle}
            setCardTitle={setCardTitle}
            cardDescription={cardDescription}
            setCardDescription={setCardDescription}
            cardColumnId={cardColumnId}
            setCardColumnId={setCardColumnId}
          />
        </>
      }
    />
  );
};
