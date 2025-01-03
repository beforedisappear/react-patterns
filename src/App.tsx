import { useState } from "react";
import { CardActions } from "./components/card/card-actions";
import { CardContent } from "./components/card/card-content";
import { ColumnActions } from "./components/column/column-actions";
import { ColumnHeader } from "./components/column/column-header";
import { AddCardButton } from "./components/card/add-card-button";
import { AssignedCard } from "./components/card/assigned-card";
import { DraggableCardsList } from "./components/card/draggable-cards-list";
import { DraggableColumn } from "./components/column/draggable-column";
import { ModalFormActions } from "./components/modals/modal-form-actions";
import { ModalHeader } from "./components/modals/modal-header";
import { ModalForm } from "./components/modals/modal-form";
import { ModalContent } from "./components/modals/modal-content";
import { Modal } from "./components/modals/modal";
import { Header } from "./components/layout/header";
import { HeaderActions } from "./components/layout/header-actions";
import { HeaderSearch } from "./components/layout/header-search";
import { Root } from "./components/layout/root";
import { StaticColumn } from "./components/column/static-column";
import { StaticCardsList } from "./components/card/static-cards-list";
import { UnassignedCard } from "./components/card/unassigned-card";
import { Columns } from "./components/column/columns";
import { CardFormFields } from "./components/modals/forms-fields/card-form-fields";
import { ColumnFormFields } from "./components/modals/forms-fields/column-form-fields";
import { sortByOrder } from "./shared/utils/sort-by-order";
import { useColumns } from "./hooks/use-columns";
import { useCards } from "./hooks/use-cards";
import { useCardsFilter } from "./hooks/use-cards-filter";
import { useModal } from "./hooks/use-modal";
import { useColumnDrag } from "./hooks/use-column-drag";
import { useCardDrag } from "./hooks/use-card-drag";
import { useShowUnassigned } from "./hooks/use-show-unassigned";
import { useForm } from "./hooks/use-form";

function App() {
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

  const { checkIsModalOpen, openModal, closeModal } = useModal();

  const columnDrag = useColumnDrag(reorderColumns);
  const cardDrag = useCardDrag(updateCard, updateCardsColumn);

  const { showUnassigned, toggleUnassignedColumn } = useShowUnassigned();

  const { columnFormControls, cardFormControls } = useForm(
    openModal,
    closeModal,
    createColumn,
    updateColumn,
    createCard,
    updateCard,
  );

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
            onOpenColumnModal={columnFormControls.openColumnModal}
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
                    onEditColumn={columnFormControls.editColumn}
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
                        onEditCard={cardFormControls.editCard}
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
              <AddCardButton
                onCreateCard={() => cardFormControls.openCardModal(column.id)}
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
                          card={card}
                          onEditCard={cardFormControls.editCard}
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

      {/* Modals */}
      {checkIsModalOpen("column") && (
        <Modal>
          <ModalContent
            modalHeader={
              <ModalHeader
                title={
                  columnFormControls.editingColumn
                    ? "Edit Column"
                    : "Add Column"
                }
                handleClose={columnFormControls.closeColumnModal}
              />
            }
            modalForm={
              <ModalForm
                formFields={
                  <ColumnFormFields
                    formData={columnFormControls.columnFormData}
                    setFormData={columnFormControls.handleChange}
                  />
                }
                formActions={
                  <ModalFormActions
                    isEditing={!!columnFormControls.editingColumn}
                    handleClose={columnFormControls.closeColumnModal}
                  />
                }
                handleFormSubmit={columnFormControls.columnFormSubmit}
              />
            }
          />
        </Modal>
      )}

      {checkIsModalOpen("card") && (
        <Modal>
          <ModalContent
            modalHeader={
              <ModalHeader
                title={cardFormControls.editingCard ? "Edit Card" : "Add Card"}
                handleClose={cardFormControls.closeCardModal}
              />
            }
            modalForm={
              <ModalForm
                formFields={
                  <CardFormFields
                    isEditing={!!cardFormControls.editingCard}
                    formData={cardFormControls.cardFormData}
                    setFormData={cardFormControls.handleChange}
                    columns={columns}
                  />
                }
                formActions={
                  <ModalFormActions
                    isEditing={!!cardFormControls.editingCard}
                    handleClose={cardFormControls.closeCardModal}
                  />
                }
                handleFormSubmit={cardFormControls.cardFormSubmit}
              />
            }
          />
        </Modal>
      )}
    </Root>
  );
}

export default App;
