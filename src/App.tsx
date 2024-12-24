import { useState, useEffect } from 'react';
import { TodoAppAsctions } from './components/todo-app-actions';
import { TodoColumn } from './components/todo-column';
import { UnassignedCards } from './components/unassigned-cards';
import { TodoColumnModal } from './components/todo-column-modal';
import { TodoColumnModalActions } from './components/todo-column-modal-actions';
import { UnassignedCard } from './components/unassigned-card';
import { UnassignedCardActions } from './components/unassigned-card-actions';
import { TodoCardModal } from './components/todo-card-modal';
import { TodoColumnCard } from './components/todo-column-card';
import { TodoModalForm } from './components/todo-modal-form';
import { TodoModalFormActions } from './components/todo-modal-form-actions';
import { TodoColumnActions } from './components/todo-column-actions';
import { TodoColumnCardActions } from './components/todo-column-card-actions';
import { TodoAppContainer } from './components/todo-app-container';
import { TodoEditingCard } from './components/todo-editing-card';
import { TodoColumnInput } from './components/todo-column-input';
import { useColumns } from './hooks/use-columns';
import { TodoAppSearch } from './components/todo-app-search';
import { useCards } from './hooks/use-cards';
import { useCardsFilters } from './hooks/use-cards-filters';
import { useUnassignedCards } from './hooks/use-unassigned-cards';
import { useColumnModal } from './hooks/use-column-modal';
import { sortByOrder } from './shared/libs/sort-by-order';

export type CardId = string;
export interface Card {
  id: CardId;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export type ColumnId = string;
export interface Column {
  id: ColumnId;
  title: string;
  order: number;
}

export const API_BASE_URL = 'http://localhost:3001';

export const DragHandle = () => (
  <svg
    className="w-4 h-4 text-gray-400 cursor-move"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

export function App() {
  const { cards, createCard, deleteCard, updateCard, fetchCards } = useCards();
  const { filteredCards, searchQuery, setSearchQuery } = useCardsFilters({
    cards: cards.cards,
  });
  const { columns, deleteColumn, updateColumn, createColumn } = useColumns({
    onSuccessDelete: fetchCards,
  });
  const { handleShowUnassigned, showUnassigned } = useUnassignedCards();

  const {
    createColumnModal,
    isOpenColumnModal,
    closeColumnModal,
    editColumnModal,
    editedColumn,
  } = useColumnModal();

  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
  const [columnTitle, setColumnTitle] = useState('');

  useEffect(() => {
    if (editedColumn) {
      setColumnTitle(editedColumn.title);
    } else {
      setColumnTitle('');
    }
  }, [editedColumn]);

  const sortedColumns = sortByOrder(columns.columns);

  const handleCardDragStart = (card: Card) => {
    setDraggedCard(card);
  };

  const handleCardDragOver = (e: React.DragEvent, cardId?: string) => {
    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleCardDrop = async (
    targetColumnId: string,
    targetCardId?: string
  ) => {
    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    if (
      targetColumnId === draggedCard.columnId &&
      targetCardId === draggedCard.id
    ) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.cards.filter(
      (card) => card.columnId === targetColumnId
    );
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        await Promise.all(
          cards.cards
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
      newOrder = targetCards.length;
    }

    await updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder
    );

    cards.setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return {
            ...card,
            columnId: targetColumnId,
            order: newOrder,
          };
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

  return (
    <TodoAppContainer
      actions={
        <TodoAppAsctions
          onOpenModal={createColumnModal}
          showUnassigned={showUnassigned}
          setShowUnassigned={handleShowUnassigned}
        />
      }
      search={
        <TodoAppSearch
          value={searchQuery}
          onChange={setSearchQuery}
        />
      }
      columns={sortedColumns}
      renderColumn={(column) => (
        <TodoColumn
          key={column.id}
          filteredCards={filteredCards}
          columns={columns.columns}
          setColumns={columns.setColumns}
          setDraggedCard={setDraggedCard}
          setDragOverCardId={setDragOverCardId}
          setIsCardModalOpen={setIsCardModalOpen}
          column={column}
          setEditingCard={setEditingCard}
          deleteCard={deleteCard}
          setActiveColumnId={columns.setActiveColumnId}
          dragOverCardId={dragOverCardId}
          draggedCard={draggedCard}
          handleCardDragOver={handleCardDragOver}
          handleCardDrop={handleCardDrop}
          icon={<DragHandle />}
          renderInput={(columnSearchQueries, setColumnSearchQueries) => (
            <TodoColumnInput
              column={column}
              columnSearchQueries={columnSearchQueries}
              setColumnSearchQueries={setColumnSearchQueries}
            />
          )}
          actions={
            <TodoColumnActions
              deleteColumn={() => deleteColumn(column.id)}
              editModalClick={() => editColumnModal(column)}
            />
          }
          renderCards={(handleDragEnd, cards) =>
            cards.map((card) => (
              <TodoColumnCard
                handleCardDragStart={handleCardDragStart}
                column={column}
                handleDragEnd={handleDragEnd}
                handleCardDragOver={handleCardDragOver}
                handleCardDrop={handleCardDrop}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                key={card.id}
                card={card}
                icon={<DragHandle />}
                actions={
                  <TodoColumnCardActions
                    setEditingCard={setEditingCard}
                    setIsCardModalOpen={setIsCardModalOpen}
                    deleteCard={deleteCard}
                    card={card}
                  />
                }
              />
            ))
          }
        />
      )}
      unassignedCards={
        showUnassigned && (
          <UnassignedCards
            cards={sortByOrder(
              filteredCards.filter(
                (card) =>
                  card.columnId === null ||
                  columns.columns.every((col) => col.id !== card.columnId)
              )
            )}
            renderCard={(card) => (
              <UnassignedCard
                key={card.id}
                icon={<DragHandle />}
                handleCardDragStart={handleCardDragStart}
                card={card}
                actions={
                  <UnassignedCardActions
                    setEditingCard={setEditingCard}
                    setIsCardModalOpen={setIsCardModalOpen}
                    deleteCard={deleteCard}
                    card={card}
                  />
                }
              />
            )}
          />
        )
      }
      columnModal={
        isOpenColumnModal && (
          <TodoColumnModal
            onSubmit={() => {
              if (editedColumn !== null) {
                updateColumn(editedColumn.id, columnTitle, editedColumn.order);
              } else {
                createColumn(columnTitle);
              }
            }}
            isEditingColumn={editedColumn !== null}
            columnTitle={columnTitle}
            setColumnTitle={setColumnTitle}
            onClose={() => {
              closeColumnModal();
              setColumnTitle('');
            }}
            actions={
              <TodoColumnModalActions
                onCloseModal={closeColumnModal}
                isEditing={editColumnModal !== null}
              />
            }
          />
        )
      }
      cardModal={
        isCardModalOpen && (
          <TodoCardModal
            onClose={() => {
              setIsCardModalOpen(false);
              setEditingCard(null);
              columns.setActiveColumnId(null);
            }}
            editingCard={editingCard}
            form={
              <TodoModalForm
                afterSubmitForm={() => {
                  setIsCardModalOpen(false);
                  setEditingCard(null);
                  columns.setActiveColumnId(null);
                }}
                activeColumnId={columns.activeColumnId}
                editingCard={editingCard}
                createCard={createCard}
                updateCard={updateCard}
                editingCardView={(cardColumnId, setCardColumnId) => (
                  <TodoEditingCard
                    cardColumnId={cardColumnId}
                    setCardColumnId={setCardColumnId}
                    columns={columns.columns.map((column) => (
                      <option
                        key={column.id}
                        value={column.id}
                      >
                        {column.title}
                      </option>
                    ))}
                  />
                )}
                actions={
                  <TodoModalFormActions
                    editingCard={editingCard}
                    setIsCardModalOpen={setIsCardModalOpen}
                    setEditingCard={setEditingCard}
                    setActiveColumnId={columns.setActiveColumnId}
                  />
                }
              />
            }
          />
        )
      }
    />
  );
}
