import { useState } from "react";
import { Header } from "./header";
import { HeaderActions } from "./header-actions";
import { HeaderSearch } from "./header-search";
import { Root } from "./root";
import {
  useCardDrag,
  useCards,
  useCardsFilter,
  CardActions,
  CardContent,
  AddCardButton,
  AssignedCard,
  StaticCardsList,
  UnassignedCard,
  DraggableCardsList,
} from "@/entities/card";
import {
  useColumnDrag,
  useColumns,
  useShowUnassigned,
  DraggableColumn,
  StaticColumn,
  Columns,
  ColumnActions,
  ColumnHeader,
} from "@/entities/column";
import {
  CreateCardModal,
  CreateColumnModal,
  UpdateCardModal,
  UpdateColumnModal,
} from "@/features/modals";
import { sortByOrder } from "@/shared/utils/sort-by-order";
import { globalEventEmmiter } from "@/interfaces/event-emmiter";

export function Board() {
  const { columns, createColumn, updateColumn, deleteColumn, reorderColumns } =
    useColumns();
  const {
    cards,
    createCard,
    updateCard,
    deleteCard,
    updateCardsColumn,
    resetCardsColumn,
  } = useCards();

  const [searchQuery, setSearchQuery] = useState("");

  const { filteredCards, getColumnCards } = useCardsFilter(cards, searchQuery);

  const columnDrag = useColumnDrag(reorderColumns);
  const cardDrag = useCardDrag(updateCard, updateCardsColumn);

  const { showUnassigned, toggleUnassignedColumn } = useShowUnassigned();

  const handleDragEnd = () => {
    columnDrag.dragEnd();
    cardDrag.dragEnd();
  };

  const handleCreateCardModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "createCardModal",
  );

  const handleEditCardModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "editCardModal",
  );

  const handleCreateColumnModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "createColumnModal",
  );

  const handleEditColumnModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "editColumnModal",
  );

  return (
    <Root>
      <Header
        headerActions={
          <HeaderActions
            showUnassigned={showUnassigned}
            onCreateColumn={handleCreateColumnModalOpen}
            toggleUnassignedColumn={toggleUnassignedColumn}
          />
        }
        headerSearch={
          <HeaderSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        }
      />

      <Columns
        columns={columns}
        renderColumns={(column) => (
          <DraggableColumn
            key={column.id}
            column={column}
            isDraggingOverColumn={columnDrag.dragOverColumnId === column.id}
            columnHeader={
              <ColumnHeader
                columnTitle={column.title}
                columnActions={
                  <ColumnActions
                    onDeleteColumn={() => {
                      deleteColumn(column.id);
                      resetCardsColumn(column.id);
                    }}
                    onEditColumn={() => handleEditColumnModalOpen(column)}
                  />
                }
              />
            }
            renderCards={(columnSearch) => (
              <DraggableCardsList
                isEmptyListWhileDragging={
                  !!cardDrag.draggedCard &&
                  getColumnCards(column.id, columnSearch).length === 0
                }
                cards={cards}
                columnId={column.id}
                list={getColumnCards(column.id, columnSearch).map((card) => (
                  <AssignedCard
                    key={card.id}
                    isDraggedCard={cardDrag.draggedCard?.id === card.id}
                    isDragOverCard={cardDrag.dragOverCardId === card.id}
                    cards={cards}
                    card={card}
                    columnId={column.id}
                    cardContent={
                      <CardContent
                        title={card.title}
                        description={card.description}
                      />
                    }
                    cardActions={
                      <CardActions
                        onEditCard={() => handleEditCardModalOpen(card)}
                        onDeleteCard={() => deleteCard(card.id)}
                      />
                    }
                    dragHandlers={{
                      onDragStart: cardDrag.dragStart,
                      onDragOver: cardDrag.dragOver,
                      onDrop: cardDrag.drop,
                      onDragEnd: handleDragEnd,
                    }}
                  />
                ))}
                dragHandlers={{
                  onDragOver: cardDrag.dragOver,
                  onDrop: cardDrag.drop,
                }}
              />
            )}
            addCardButton={
              <AddCardButton
                onCreateCard={() => handleCreateCardModalOpen(column.id)}
              />
            }
            dragHandlers={{
              onDragStart: columnDrag.dragStart,
              onDragOver: columnDrag.dragOver,
              onDrop: columnDrag.drop,
              onDragEnd: handleDragEnd,
            }}
          />
        )}
        unassignedColumn={
          showUnassigned && (
            <StaticColumn
              title="Unassigned Cards"
              cards={
                <StaticCardsList
                  list={sortByOrder(
                    filteredCards.filter(
                      (card) =>
                        card.columnId === null ||
                        columns.every((col) => col.id !== card.columnId),
                    ),
                  ).map((card) => (
                    <UnassignedCard
                      key={card.id}
                      dragHandlers={{
                        onDragStart: () => cardDrag.dragStart(card),
                        onDragEnd: handleDragEnd,
                      }}
                      cardContent={
                        <CardContent
                          title={card.title}
                          description={card.description}
                        />
                      }
                      cardActions={
                        <CardActions
                          onEditCard={() => handleEditCardModalOpen(card)}
                          onDeleteCard={() => deleteCard(card.id)}
                        />
                      }
                    />
                  ))}
                />
              }
            />
          )
        }
      />

      <CreateColumnModal createColumn={createColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />
      <CreateCardModal createCard={createCard} />
      <UpdateCardModal columns={columns} updateCard={updateCard} />
    </Root>
  );
}
