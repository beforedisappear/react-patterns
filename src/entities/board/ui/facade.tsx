import { $api } from '@/shared/api';
import { DragHandle } from '@/shared/assets/drag-handle';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { useState, useEffect } from 'react';
import { Card, Column } from '../model/types';
import { CardModal } from './card-modal';
import { useCardModal } from '../hooks/use-card-modal';
import { ColumnModal } from './column-modal';
import { useColumnModal } from '../hooks/use-column-modal';
import { useCards } from '../hooks/use-cards';
import { useColumns } from '../hooks/use-columns';

export const BoardFacade = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem('showUnassigned');
    return saved ? JSON.parse(saved) : false;
  });
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);

  const { columns, setColumns, createColumn, updateColumn } = useColumns();

  const { cards, setCards, createCard, updateCard } = useCards();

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
    // TODO: props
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
    // TODO: props
  } = useColumnModal({ createColumn, updateColumn });

  useEffect(() => {
    localStorage.setItem('showUnassigned', JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
  }, []);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle('');
    }
  }, [editingColumn]);

  const fetchColumns = async () => {
    const response = await $api.get(`columns`);
    setColumns(response.data);
  };

  const deleteColumn = async (id: string) => {
    await $api.delete(`/columns/${id}`);
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card
      )
    );
  };

  const deleteCard = async (id: string) => {
    await $api.delete(`cards/${id}`);
    setCards(cards.filter((card) => card.id !== id));
  };

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || '';
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === '' ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch))
      )
    );
  };

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    // Update all columns in the backend
    await Promise.all(
      updatedColumns.map((col) =>
        $api.patch(`columns/${col.id}`, {
          order: col.order,
        })
      )
    );
  };

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleCardDragOver = (
    e: React.DragEvent,

    cardId?: string
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    // If dropping on the same card, do nothing
    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    // If dropping in the same column and position, do nothing
    if (
      targetColumnId === draggedCard.columnId &&
      targetCardId === draggedCard.id
    ) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.filter(
      (card) => card.columnId === targetColumnId
    );
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        // Update orders of other cards in the column
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id
            )
            .map((card) =>
              updateCard(
                card.id,
                card.title,
                card.description,
                card.columnId,
                card.order + 1
              )
            )
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder
    );

    // Update local state
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return { ...card, columnId: targetColumnId, order: newOrder };
        }
        if (
          card.columnId === targetColumnId &&
          card.order >= newOrder &&
          card.id !== draggedCard.id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
      return updatedCards;
    });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {/* header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 items-center">
            <Button onClick={() => setIsColumnModalOpen(true)}>
              Add Column
            </Button>
            <Button
              onClick={() => setShowUnassigned(!showUnassigned)}
              variant="outline"
              className={showUnassigned && 'bg-gray-200 hover:bg-gray-300'}
            >
              {showUnassigned ? 'Hide Unassigned' : 'Show Unassigned'}
            </Button>
          </div>
          <div className="w-64">
            <Input
              placeholder="Search cards..."
              value={searchQuery}
              onChange={(v) => setSearchQuery(v)}
            />
          </div>
        </div>
        {/* --- */}

        {/* columns */}
        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <div
              key={column.id}
              draggable
              onDragStart={(e) => handleColumnDragStart(e, column)}
              onDragOver={(e) => handleColumnDragOver(e, column.id)}
              onDrop={(e) => handleColumnDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <div className="cursor-grab active:cursor-grabbing">
                    <DragHandle />
                  </div>
                  <h2 className="text-lg font-semibold">{column.title}</h2>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      setEditingColumn(column);
                      setIsColumnModalOpen(true);
                    }}
                    variant="ghost-secondary"
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => deleteColumn(column.id)}
                    variant="ghost-destructive"
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <div className="mb-4">
                <Input
                  placeholder="Search in column..."
                  value={columnSearchQueries[column.id] || ''}
                  onChange={(v) =>
                    setColumnSearchQueries((prev) => ({
                      ...prev,
                      [column.id]: v,
                    }))
                  }
                />
              </div>

              <div
                className={`space-y-2 min-h-[50px] ${
                  draggedCard && getColumnCards(column.id).length === 0
                    ? 'border-2 border-dashed border-gray-300 rounded-lg p-2'
                    : ''
                }`}
                onDragOver={(e) => handleCardDragOver(e, column.id)}
                onDrop={(e) => handleCardDrop(e, column.id)}
              >
                {getColumnCards(column.id).map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    onDragOver={(e) => handleCardDragOver(e, card.id)}
                    onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                    onDragEnd={handleDragEnd}
                    className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                      draggedCard?.id === card.id ? 'opacity-50' : ''
                    } ${dragOverCardId === card.id ? 'border-t-4 border-t-blue-500' : ''}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <div className="cursor-grab active:cursor-grabbing mt-1">
                          <DragHandle />
                        </div>
                        <div>
                          <h3 className="font-medium">{card.title}</h3>
                          <p className="text-sm text-gray-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost-secondary"
                          onClick={() => {
                            setEditingCard(card);
                            handleCardModalOpenChange(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost-destructive"
                          onClick={() => deleteCard(card.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                <Button
                  onClick={() => {
                    setActiveColumnId(column.id);
                    handleCardModalOpenChange(true);
                  }}
                  variant="ghost-secondary"
                >
                  + Add Card
                </Button>
              </div>
            </div>
          ))}

          {/* Unassigned Cards */}
          {showUnassigned && (
            <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Unassigned Cards</h2>
              </div>
              <div className="space-y-2">
                {sortByOrder(
                  filteredCards.filter(
                    (card) =>
                      card.columnId === null ||
                      columns.every((col) => col.id !== card.columnId)
                  )
                ).map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    className="bg-gray-50 p-3 rounded border border-gray-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2">
                        <div className="cursor-grab active:cursor-grabbing mt-1">
                          <DragHandle />
                        </div>
                        <div>
                          <h3 className="font-medium">{card.title}</h3>
                          <p className="text-sm text-gray-600">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => {
                            setEditingCard(card);
                            handleCardModalOpenChange(true);
                          }}
                          variant="ghost-secondary"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost-destructive"
                          onClick={() => deleteCard(card.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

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
      </div>
    </div>
  );
};
