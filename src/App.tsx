import { useState } from 'react';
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
import { useDrageCard } from './hooks/use-drag-card';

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
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const { cards, createCard, deleteCard, updateCard, fetchCards } = useCards();
  const { filteredCards, searchQuery, setSearchQuery } = useCardsFilters({
    cards: cards.cards,
  });

  const { columns, deleteColumn, updateColumn, createColumn } = useColumns({
    onSuccessDelete: fetchCards,
  });
  const {
    createColumnModal,
    isOpenColumnModal,
    closeColumnModal,
    editColumnModal,
    editedColumn,
  } = useColumnModal();

  const { handleShowUnassigned, showUnassigned } = useUnassignedCards();

  const {
    draggedCard,
    setDraggedCard,
    dragOverCardId,
    handleCardDragOver,
    handleCardDrop,
    setDragOverCardId,
  } = useDrageCard({
    cards: filteredCards,
    setCards: cards.setCards,
    updateCard,
  });

  const sortedColumns = sortByOrder(columns.columns);

  const handleCardDragStart = (card: Card) => {
    setDraggedCard(card);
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
          addCard={() => {
            columns.setActiveColumnId(column.id);
            setIsCardModalOpen(true);
          }}
          setEditingCard={setEditingCard}
          filteredCards={filteredCards}
          columns={columns.columns}
          onSetColumns={columns.setColumns}
          setDraggedCard={setDraggedCard}
          setDragOverCardId={setDragOverCardId}
          column={column}
          deleteCard={deleteCard}
          dragOverCardId={dragOverCardId}
          draggedCard={draggedCard}
          handleCardDragOver={handleCardDragOver}
          handleCardDrop={handleCardDrop}
          icon={<DragHandle />}
          renderInput={(columnSearchQueries, setColumnSearchQueries) => (
            <TodoColumnInput
              value={columnSearchQueries[column.id] || ''}
              onChange={(value) => {
                setColumnSearchQueries((prev) => ({
                  ...prev,
                  [column.id]: value,
                }));
              }}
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
                    deleteCard={deleteCard}
                    card={card}
                    onEditCard={() => {
                      setEditingCard(card);
                      setIsCardModalOpen(true);
                    }}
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
                    deleteCard={deleteCard}
                    card={card}
                    onEditCard={() => {
                      setEditingCard(card);
                      setIsCardModalOpen(true);
                    }}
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
            isEditingColumn={editedColumn !== null}
            createColumn={createColumn}
            editedColumn={editedColumn}
            updateColumn={updateColumn}
            onClose={() => closeColumnModal()}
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
                    cancelForm={() => {
                      setIsCardModalOpen(false);
                      setEditingCard(null);
                      columns.setActiveColumnId(null);
                    }}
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
