import { BlockActions } from '@/shared/ui/block-actions';
import { sortByOrder } from '@/shared/helpers';

import { Column, ColumnUnassign, useDragColumn, useShowUnassignedColumn } from '@/features/column';
import {
  Card,
  CardAddButton,
  CardUnassign,
  useDragCard,
  useSearchGlobalCards,
} from '@/features/card';

import { TablePageLayout } from './ui/table-page-layout';
import { Header } from './ui/header';
import { HeaderActions } from './ui/head-actions';
import { globalModalEvents } from '@/interfaces/global-modal-events';
import { useCards } from '@/services/card';
import { useColumns } from '@/services/column';

export function Board() {
  const { deleteCard, unassignCards } = useCards();
  const { columns, deleteColumn } = useColumns();
  const { filteredCards, searchQuery, setSearchQuery } = useSearchGlobalCards();
  const sortedColumns = sortByOrder(columns);

  const { onShowUnassigned, showUnassigned } = useShowUnassignedColumn();

  const openAddCardModal = globalModalEvents.bindEmit('openAddCardModal');
  const openEditCardModal = globalModalEvents.bindEmit('openEditCardModal');
  const openAddColumnModal = globalModalEvents.bindEmit('openAddColumnModal');
  const openEditColumnModal = globalModalEvents.bindEmit('openEditColumnModal');

  const {
    dragOverColumnId,
    setDragOverColumnId,
    setDraggedColumn,
    onColumnDragOver,
    onColumnDragStart,
    onColumnDrop,
  } = useDragColumn();
  const {
    dragOverCardId,
    setDragOverCardId,
    draggedCard,
    setDraggedCard,
    onCardDragOver,
    onCardDragStart,
    onCardDrop,
  } = useDragCard();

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
                onAddColumn={openAddColumnModal}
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
                onEdit={() => openEditColumnModal(column)}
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
                    onEdit={() => openEditCardModal({ card })}
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
            addButton={<CardAddButton onAdd={() => openAddCardModal({ columnId: column.id })} />}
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
                    onEdit={() => openEditCardModal({ card })}
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
          />
        )}
      </TablePageLayout>
    </>
  );
}
