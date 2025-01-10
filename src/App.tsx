import { useState } from "react";
import { CardActions } from "./components/card/card-actions";
import { CardContent } from "./components/card/card-content";
import { ColumnActions } from "./components/column/column-actions";
import { ColumnHeader } from "./components/column/column-header";
import { AddCardButton } from "./components/card/add-card-button";
import { AssignedCard } from "./components/card/assigned-card";
import { DraggableCardsList } from "./components/card/draggable-cards-list";
import { DraggableColumn } from "./components/column/draggable-column";
import { Header } from "./components/layout/header";
import { HeaderActions } from "./components/layout/header-actions";
import { HeaderSearch } from "./components/layout/header-search";
import { Root } from "./components/layout/root";
import { StaticColumn } from "./components/column/static-column";
import { StaticCardsList } from "./components/card/static-cards-list";
import { UnassignedCard } from "./components/card/unassigned-card";
import { Columns } from "./components/column/columns";
import { sortByOrder } from "./shared/utils/sort-by-order";
import { useColumns } from "./hooks/use-columns";
import { useCards } from "./hooks/use-cards";
import { useCardsFilter } from "./hooks/use-cards-filter";
import { useColumnDrag } from "./hooks/use-column-drag";
import { useCardDrag } from "./hooks/use-card-drag";
import { useShowUnassigned } from "./hooks/use-show-unassigned";
import { useColumnModalOpen } from "./column-modal/use-column-modal-open";
import { useCardModalOpen } from "./card-modal/use-card-modal-open";
import { CardModalProvider } from "./card-modal/card-modal-provider";
import { ColumnModalProvider } from "./column-modal/column-modal-provider";
import { CreateColumnModal } from "./column-modal/create-column/create-column-modal";
import { UpdateColumnModal } from "./column-modal/update-column/update-column-modal";
import { CreateCardModal } from "./card-modal/create-card/create-card-modal";
import { UpdateCardModal } from "./card-modal/update-card/update-card-modal";

const AppContent = () => {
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

  const { openColumnModal, editColumn } = useColumnModalOpen();
  const { openCardModal, editCard } = useCardModalOpen();

  const handleDragEnd = () => {
    columnDrag.dragEnd();
    cardDrag.dragEnd();
  };

  return (
    <Root>
      <Header
        headerActions={
          <HeaderActions
            showUnassigned={showUnassigned}
            onOpenColumnModal={openColumnModal}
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
                    column={column}
                    onDeleteColumn={(columnId) => {
                      deleteColumn(columnId);
                      resetCardsColumn(columnId);
                    }}
                    onEditColumn={editColumn}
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
                        card={card}
                        onEditCard={editCard}
                        onDeleteCard={deleteCard}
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
              <AddCardButton onCreateCard={() => openCardModal(column.id)} />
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
                          card={card}
                          onEditCard={editCard}
                          onDeleteCard={deleteCard}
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
};

export default function App() {
  return (
    <ColumnModalProvider>
      <CardModalProvider>
        <AppContent />
      </CardModalProvider>
    </ColumnModalProvider>
  );
}
