import { BlockActions } from '@/shared/ui/block-actions';
import { sortByOrder } from '@/shared/helpers';

import { CardAddModal, CardEditModal, useCardModalOpen } from '@/card-modal';
import { ColumnAddModal, ColumnEditModal, useColumnModalOpen } from '@/column-modal';
import {
  Column,
  ColumnUnassign,
  useColumns,
  useDragColumn,
  useShowUnassignedColumn,
} from '@/column';
import {
  Card,
  CardAddButton,
  CardUnassign,
  useCards,
  useDragCard,
  useSearchGlobalCards,
} from '@/card';
import { Header, HeaderActions, TablePageLayout } from '@/layout';

export default function App() {
  const { cards, createCard, deleteCard, updateCard, unassignCards, setCards } = useCards();
  const { columns, createColumn, deleteColumn, updateColumn, setColumns } = useColumns();
  const { filteredCards, searchQuery, setSearchQuery } = useSearchGlobalCards({ cards });
  const sortedColumns = sortByOrder(columns);

  const { onShowUnassigned, showUnassigned } = useShowUnassignedColumn();
  const { openColumnModal } = useColumnModalOpen();
  const { openCardModal } = useCardModalOpen();

  const {
    dragOverColumnId,
    setDragOverColumnId,
    setDraggedColumn,
    onColumnDragOver,
    onColumnDragStart,
    onColumnDrop,
  } = useDragColumn({
    columns,
    setColumns,
  });
  const {
    dragOverCardId,
    setDragOverCardId,
    draggedCard,
    setDraggedCard,
    onCardDragOver,
    onCardDragStart,
    onCardDrop,
  } = useDragCard({
    cards,
    setCards,
    updateCard,
  });

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  return (
    <>
      <TablePageLayout
        header={
          <Header
            actions={
              <HeaderActions
                showUnassigned={showUnassigned}
                onAddColumn={openColumnModal}
                onUnassign={() => onShowUnassigned(!showUnassigned)}
              />
            }
            searchQuery={searchQuery}
            onSearch={setSearchQuery}
          />
        }
      >
        {sortedColumns.map(column => (
          <Column
            key={column.id}
            column={column}
            cards={filteredCards}
            dragEvents={{
              dragOverColumnId,
              onColumnDragStart: () => onColumnDragStart(column),
              onColumnDragOver: () => onColumnDragOver(column.id),
              onColumnDrop: () => onColumnDrop(column.id),
              onDragEnd: handleDragEnd,
              isDraggedCard: !!draggedCard && draggedCard.columnId === column.id,
              onCardDragOver: () => onCardDragOver(column.id),
              onCardDrop: () => onCardDrop(column.id),
            }}
            actions={
              <BlockActions
                onEdit={() => openColumnModal(column)}
                onDelete={() => deleteColumn(column.id, () => unassignCards(column.id))}
              />
            }
            renderCards={card => (
              <Card
                key={card.id}
                dragEvents={{
                  draggedCardId: draggedCard?.id,
                  dragOverCardId: dragOverCardId || undefined,
                  onCardDragOver: () => onCardDragOver(card.id),
                  onCardDragStart: () => onCardDragStart(card),
                  onCardDrop: () => onCardDrop(column.id, card.id),
                  onDragEnd: handleDragEnd,
                }}
                card={card}
                actions={
                  <BlockActions
                    onEdit={() => openCardModal({ card })}
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
            addButton={<CardAddButton onAdd={() => openCardModal({ columnId: column.id })} />}
          />
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <ColumnUnassign
            cards={filteredCards}
            columns={sortedColumns}
            renderCards={card => (
              <CardUnassign
                key={card.id}
                card={card}
                onCardDragStart={() => onCardDragStart(card)}
                actions={
                  <BlockActions
                    onEdit={() => openCardModal({ card })}
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
          />
        )}
      </TablePageLayout>
      {/* Modals */}
      <ColumnAddModal createColumn={createColumn} />
      <ColumnEditModal updateColumn={updateColumn} />
      <CardAddModal createCard={createCard} />
      <CardEditModal columns={columns} updateCard={updateCard} />
    </>
  );
}
