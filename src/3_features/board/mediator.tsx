import { useCards, useColumns } from '@/services/board';
import { UsersSelect, useUsers } from '@/services/user';

import { AddCardModal, EditCardModal, useCardModalOpen } from './card-modal';
import { AddColumnModal, EditColumnModal, useColumnModalOpen } from './column-modal';
import { useCardDrag } from './hooks/use-card-drag';
import { useDragColumns } from './hooks/use-drag-columns';
import { useFilteredCards } from './hooks/use-filtered-cards';
import { useUnassigned } from './hooks/use-unassigned';
import { getColumnCards } from './lib/get-column-cards';
import { BoardLayout } from './ui/board-layout';
import { Card } from './ui/card';
import { Column } from './ui/column';
import { BoardHeader } from './ui/header';

export const BoardMediator = () => {
  const { cards, reorderCards, updateCard, deleteCard } = useCards({
    shouldFetch: true,
  });

  const { columns, reorderColumns, deleteColumn } = useColumns({
    shouldFetch: true,
  });

  const { filteredCards, searchQuery, setSearchQuery } = useFilteredCards({
    cards,
  });

  const { showUnassigned, toggleUnassigned, unassigned } = useUnassigned({
    cards,
    columns,
  });

  const { dragOverColumnId, getDragColumnProps, draggedColumn, handleColDragEnd } = useDragColumns({
    columns,
    reorderColumns,
  });

  const { dragOverCardId, draggedCard, handleCardDragEnd, getDragCardProps } = useCardDrag({
    reorderCards,
  });

  const handleDragEnd = () => {
    handleColDragEnd();
    handleCardDragEnd();
  };

  const { openAddCardModal, openEditCardModal } = useCardModalOpen();
  const { openCreateColumnModal, openEditColumnModal } = useColumnModalOpen();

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
          {columns.map((column) => (
            <Column
              {...getDragColumnProps(column)}
              onDragEnd={handleDragEnd}
              key={column.id}
              title={<Column.Title>{column.title}</Column.Title>}
              cards={getColumnCards(column.id, filteredCards)}
              dragged={draggedColumn?.id === column.id}
              draggedOver={dragOverColumnId === column.id}
              renderCard={(card) => (
                <Card
                  key={`${card.title}${card.order}`}
                  card={card}
                  {...getDragCardProps(card, column)}
                  onDragEnd={handleDragEnd}
                  dragged={draggedCard?.id === card.id}
                  draggedOver={dragOverCardId === card.id}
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
              addCard={<Column.AddCardButton onClick={() => openAddCardModal(column.id)} />}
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
      modals={
        <>
          <EditCardModal />
          <AddCardModal />
          <AddColumnModal />
          <EditColumnModal />
        </>
      }
    />
  );
};
