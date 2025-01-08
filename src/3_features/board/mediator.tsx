import { useCards, useColumns } from '@/services/board';
import { UsersSelect, useUsers } from '@/services/user';

import { cn } from '@/shared/lib';

import { useBoardModalsContext } from './context/modals-context';
import { useCardDrag } from './hooks/use-card-drag';
import { useDragColumns } from './hooks/use-drag-columns';
import { useFilteredCards } from './hooks/use-filtered-cards';
import { useUnassigned } from './hooks/use-unassigned';
import { getColumnCards } from './lib/get-column-cards';
import { sortByOrder } from './lib/sort-by-order';
import { BoardLayout } from './ui/board-layout';
import { Card } from './ui/card';
import { Column } from './ui/column';
import { BoardHeader } from './ui/header';

export const BoardMediator = () => {
  const { cards, setCards, updateCard, deleteCard } = useCards({
    shouldFetch: true,
  });

  const { columns, setColumns, deleteColumn } = useColumns({
    shouldFetch: true,
  });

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

  const { openCreateCardModal, openCreateColumnModal, openEditCardModal, openEditColumnModal } =
    useBoardModalsContext();

  const { users } = useUsers({ shouldFetch: true });

  return (
    <BoardLayout
      header={
        <BoardHeader
          toggleUnassigned={toggleUnassigned}
          showUnassigned={showUnassigned}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          onAddColClick={openCreateColumnModal}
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
                  key={`${card.title}${card.order}`}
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
                  workerSelect={
                    <UsersSelect
                      onChangeUser={(user) =>
                        updateCard(
                          card.id,
                          card.title,
                          card.description,
                          card.columnId,
                          card.order,
                          user.id
                        )
                      }
                      value={card.workerId}
                      users={users}
                    />
                  }
                  actions={
                    <Card.Actions
                      onDeleteClick={() => deleteCard(card.id)}
                      onEditClick={() => openEditCardModal(card)}
                    />
                  }
                />
              )}
              renderSearch={({ searchQuery, setSearchQuery }) => (
                <Column.Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              )}
              addCard={<Column.AddCardButton onClick={() => openCreateCardModal(column.id)} />}
              actions={
                <Column.Actions
                  onEditClick={() => openEditColumnModal(column)}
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
    />
  );
};
