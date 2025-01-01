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
import { useDragColumns } from '../hooks/use-drag-columns';
import { useCardDrag } from '../hooks/use-card-drag';
import { cn } from '@/shared/lib';

export const BoardFacade = () => {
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

  const {
    dragOverColumnId,
    handleColDragEnd,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
  } = useDragColumns({
    columns,
    setColumns,
  });

  const {
    dragOverCardId,
    draggedCard,
    handleCardDragEnd,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
  } = useCardDrag({
    cards,
    setCards,
    updateCard,
  });

  const sortedColumns = sortByOrder(columns);

  const handleDragEnd = () => {
    handleColDragEnd();
    handleCardDragEnd();
  };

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
              draggable
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              key={column.id}
              title={<Column.Title>{column.title}</Column.Title>}
              cards={getColumnCards(column.id, filteredCards)}
              className={
                dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''
              }
              renderCard={(card) => (
                <Card
                  key={column.id}
                  card={card}
                  draggable
                  onDragStart={(e) => handleCardDragStart(e, card)}
                  onDragOver={(e) => handleCardDragOver(e, card.id)}
                  onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                  onDragEnd={handleDragEnd}
                  className={cn({
                    'opacity-50': draggedCard?.id === card.id,
                    'border-t-4 border-t-blue-500': dragOverCardId === card.id,
                  })}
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
