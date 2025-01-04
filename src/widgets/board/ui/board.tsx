import { AddCardModal, EditCardModal } from '@/features/card-modal';
import { AddColumnModal, EditColumnModal } from '@/features/column-modal';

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

import { useBoardModalsContext } from '../context/modals-context';

export const BoardWidget = () => {
  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();

  const { columns, setColumns, createColumn, updateColumn, deleteColumn } = useColumns({
    setCards,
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

  const {
    openCreateCardModal,
    openCreateColumnModal,
    openEditCardModal,
    openEditColumnModal,
  } = useBoardModalsContext();

  // const { openCreateCardModal, openEditCardModal } = useCardModalOpen();
  // const { openCreateColumnModal, openEditColumnModal } = useColumnModalOpen();

  return (
    <Board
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
                  actions={
                    <Card.Actions
                      onDeleteClick={() => deleteCard(card.id)}
                      onEditClick={() => openEditCardModal(card)}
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
                <Column.AddCardButton onClick={() => openCreateCardModal(column.id)} />
              }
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
          <EditColumnModal updateColumn={updateColumn} />
          <AddColumnModal createColumn={createColumn} />
          <EditCardModal columns={columns} updateCard={updateCard} />
          <AddCardModal createCard={createCard} />
        </>
      }
    />
  );
};
