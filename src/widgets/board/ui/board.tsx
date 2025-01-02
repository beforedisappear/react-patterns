import { CardModal, useCardModalOpen } from '@/features/card-modal';
import { ColumnModal } from '@/features/column-modal';
import { useColumnModal } from '@/features/column-modal/hooks/use-column-modal';

import {
  Board,
  BoardHeader,
  Card,
  Column,
  getColumnCards,
  sortByOrder,
  useCardDrag,
  useCards,
  useColumns,
  useDragColumns,
  useFilteredCards,
  useUnassigned,
} from '@/entities/board';

import { cn } from '@/shared/lib';

export const BoardWidget = () => {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();

  const { columns, setColumns, createColumn, updateColumn, deleteColumn } = useColumns({
    setCards,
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

  const { addCard, editCard } = useCardModalOpen();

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
              className={dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''}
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
                      onEditClick={() => editCard(card)}
                    />
                  }
                />
              )}
              renderSearch={({ searchQuery, setSearchQuery }) => (
                <Column.Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              )}
              addCard={<Column.AddCardButton onClick={() => addCard(column.id)} />}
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
          <CardModal columns={columns} createCard={createCard} updateCard={updateCard} />
        </>
      }
    />
  );
};
