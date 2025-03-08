import { BlockActions } from './components/block-actions';
import { CardAddButton } from './components/card-add-button';
import { Card } from './components/card';
import { Column } from './components/column';
import { SearchInput } from './components/search-input';
import { HeaderActions } from './components/head-actions';
import { Header } from './components/header';
import { ColumnUnassign } from './components/column-unassign';
import { CardUnassign } from './components/card-unassing';
import { ColumnModal } from './column-modal/column-modal';
import { sortByOrder } from './helpers/sortByOrder';
import { useColumns } from './hooks/useColumns';
import { useCards } from './hooks/useCards';
import { useSearchGlobalCards } from './hooks/useSearchGlobalCards';
import { useShowUnassignedColumn } from './hooks/useShowUnassignedColumn';
import { useDragColumn } from './hooks/useDragColumn';
import { useDragCard } from './hooks/useDragCard';
import { CardModal, CardModalProvider, useCardModalOpen } from './card-modal';
import { ColumnModalProvider, useColumnModalOpen } from './column-modal';

function AppContent() {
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
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          actions={
            <HeaderActions
              showUnassigned={showUnassigned}
              onAddColumn={openColumnModal}
              onUnassign={() => onShowUnassigned(!showUnassigned)}
            />
          }
          search={
            <SearchInput
              value={searchQuery}
              placeholder="Search cards..."
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          }
        />

        <div className="flex gap-4 overflow-x-auto">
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
              renderSearchQuery={({ value, onChange }) => (
                <SearchInput
                  value={value}
                  placeholder="Search in column..."
                  onChange={onChange}
                  className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              )}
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
        </div>

        {/* Modals */}
        <ColumnModal createColumn={createColumn} updateColumn={updateColumn} />
        <CardModal columns={columns} createCard={createCard} updateCard={updateCard} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ColumnModalProvider>
      <CardModalProvider>
        <AppContent />
      </CardModalProvider>
    </ColumnModalProvider>
  );
}
