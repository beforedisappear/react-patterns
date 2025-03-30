import { BlockActions } from '@/shared/ui/block-actions';
import { sortByOrder } from '@/shared/helpers';

import {
  Column,
  ColumnUnassign,
  useColumns,
  useDragColumn,
  useShowUnassignedColumn,
} from '@/modules/column';
import {
  Card,
  CardAddButton,
  CardUnassign,
  useCards,
  useDragCard,
  useSearchGlobalCards,
} from '@/modules/card';

import { globalEventEmitter } from '@/interfaces/event-emmiter';
import { TablePageLayout } from './ui/table-page-layout';
import { Header } from './ui/header';
import { HeaderActions } from './ui/head-actions';

export function Board() {
  const { cards, deleteCard, updateCard, unassignCards, setCards } = useCards();
  const { columns, deleteColumn, setColumns } = useColumns();
  const { filteredCards, searchQuery, setSearchQuery } = useSearchGlobalCards({ cards });
  const sortedColumns = sortByOrder(columns);

  const { onShowUnassigned, showUnassigned } = useShowUnassignedColumn();

  const openAddCardModal = globalEventEmitter.emit.bind(globalEventEmitter, 'openAddCardModal');
  const openEditCardModal = globalEventEmitter.emit.bind(globalEventEmitter, 'openEditCardModal');
  const openAddColumnModal = globalEventEmitter.emit.bind(globalEventEmitter, 'openAddColumnModal');
  const openEditColumnModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    'openEditColumnModal',
  );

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
