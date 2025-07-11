import { useState } from "react";

import {
  ColumnComponent,
  useColumns,
  useUnassigned,
  useColumnDrag,
} from "@/modules/columns";
import { useCards, useCardDrag, cardsFilters, CardTile } from "@/modules/cards";
import {
  AddCardModal,
  EditCardModal,
  AddColumnModal,
  EditColumnModal,
  ModalProvider,
} from "@/modules/modal";
import { UsersListSelect } from "@/modules/users";
import { sortByOrder, DragHandle } from "@/shared";
import { cardEventEmmiter } from "@/interfaces/card-modal-events";
import { columnEventEmitter } from "@/interfaces/column-modal-events";

import { EditActions } from "../components/editActions";
import { AppLayot, ColumnsWrapper } from "../components/layout";
import { AppHeader, ColumnHeader, H2Header } from "../components/header";
import {
  ButtonAddCard,
  ButtonBlue,
  ButtonUnassigned,
} from "../components/button";

function TasksDeskComponent() {
  const [searchQuery, setSearchQuery] = useState("");

  const { cards, setCards, createCard, updateCard, deleteCard } = useCards();
  const {
    columns,
    setColumns,
    sortedColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  } = useColumns({ cards, setCards });

  const { showUnassigned, toggleUnassigned } = useUnassigned();

  const {
    dragOverColumnId,
    onDragEndColumn,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
  } = useColumnDrag({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    onDragEndCard,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
  } = useCardDrag({
    cards,
    setCards,
    updateCard,
  });

  const { filteredCards, getColumnCards } = cardsFilters(cards, searchQuery);

  const handleDragEnd = () => {
    onDragEndColumn();
    onDragEndCard();
  };

  return (
    <AppLayot>
      <AppHeader
        actions={
          <>
            <ButtonBlue
              onClick={() => columnEventEmitter.emit("addColumn", undefined)}
              size="large"
            >
              Add Column
            </ButtonBlue>
            <ButtonUnassigned
              onClick={toggleUnassigned}
              unassigned={showUnassigned}
            />
          </>
        }
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ColumnsWrapper>
        {sortedColumns.map((column) => (
          <ColumnComponent
            key={column.id}
            columnDragActions={{
              onDragStart: (e) => handleColumnDragStart(e, column),
              onDragOver: (e) => handleColumnDragOver(e, column.id),
              onDrop: (e) => handleColumnDrop(e, column.id),
              onDragEnd: handleDragEnd,
            }}
            headerClassName={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
              dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
            }`}
            header={
              <ColumnHeader
                title={<H2Header>{column.title}</H2Header>}
                actions={
                  <EditActions
                    onDelete={() => deleteColumn(column.id)}
                    onEdit={() => columnEventEmitter.emit("editColumn", column)}
                  />
                }
              />
            }
            renderSearch={({ value, onChange }) => (
              <input
                type="text"
                placeholder="Search in column..."
                value={value}
                onChange={onChange}
                className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            )}
            bodyClassName={(searchQuery) =>
              `min-h-[50px] ${
                draggedCard &&
                getColumnCards(column.id, searchQuery).length === 0
                  ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                  : ""
              }`
            }
            cardDragActions={{
              onDragOver: (e) => handleCardDragOver(e, column.id),
              onDrop: (e) => handleCardDrop(e, column.id),
            }}
            renderBody={(searchQuery) =>
              getColumnCards(column.id, searchQuery).map((card) => (
                <CardTile
                  key={card.id}
                  card={card}
                  actions={
                    <EditActions
                      onEdit={() => cardEventEmmiter.emit("editCard", card)}
                      onDelete={() => deleteCard(card.id)}
                      className={"text-sm"}
                    />
                  }
                  draggedCardId={draggedCard?.id}
                  dragOverCardId={dragOverCardId}
                  drugHandle={<DragHandle />}
                  dragActions={{
                    onDragStart: (e) => handleCardDragStart(e, card),
                    onDragOver: (e) => handleCardDragOver(e, card.id),
                    onDragEnd: handleDragEnd,
                  }}
                  dropActions={{
                    onDrop: (e) => handleCardDrop(e, column.id, card.id),
                  }}
                />
              ))
            }
            actionButton={
              <ButtonAddCard
                onClick={() => cardEventEmmiter.emit("addCard", column.id)}
              />
            }
          />
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <ColumnComponent
            header={<H2Header>Unassigned Cards</H2Header>}
            renderBody={() =>
              sortByOrder(
                filteredCards.filter(
                  (card) =>
                    card.columnId === null ||
                    columns.every((col) => col.id !== card.columnId),
                ),
              ).map((card) => (
                <CardTile
                  key={card.id}
                  card={card}
                  actions={
                    <EditActions
                      onEdit={() => cardEventEmmiter.emit("editCard", card)}
                      onDelete={() => deleteCard(card.id)}
                      className={"text-sm"}
                    />
                  }
                  drugHandle={<DragHandle />}
                  dragActions={{
                    onDragStart: (e) => handleCardDragStart(e, card),
                  }}
                />
              ))
            }
          />
        )}
      </ColumnsWrapper>
      {/* Modals */}

      <AddColumnModal createColumn={createColumn} />
      <EditColumnModal updateColumn={updateColumn} />

      <AddCardModal
        createCard={createCard}
        usersListSelect={({ cardAssign, changeCardAssign }) => (
          <UsersListSelect
            onSelect={changeCardAssign}
            selectedUserId={cardAssign ?? ""}
          />
        )}
      />
      <EditCardModal
        columns={columns}
        updateCard={updateCard}
        usersListSelect={({ cardAssign, changeCardAssign }) => (
          <UsersListSelect
            onSelect={changeCardAssign}
            selectedUserId={cardAssign ?? ""}
          />
        )}
      />
    </AppLayot>
  );
}

export default function TasksDesk() {
  return (
    <ModalProvider>
      <TasksDeskComponent />
    </ModalProvider>
  );
}
