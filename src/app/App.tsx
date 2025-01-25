import { useCard } from "../features/todolist/model/use-card.ts";
import { CardColumnsSelect } from "../features/todolist/ui/card/card-columns-select.tsx";
import { useColumn } from "../features/todolist/model/use-column.ts";
import { useUnassigned } from "../features/todolist/model/use-unassigned.ts";
import { sortByOrder } from "../shared/lib/data.ts";
import { Toolbar } from "../features/todolist/ui/toolbar.tsx";
import { TaskCard } from "../features/todolist/ui/card/task-card.tsx";
import { UnassignedCards } from "../features/todolist/ui/column/unassigned-cards.tsx";
import { ColumnHeader } from "../features/todolist/ui/column/column-header.tsx";
import { Dialog } from "../shared/lib/dialog";
import { useDialog } from "../shared/lib/dialog/model/context.ts";
import { CardDescriptionArea } from "../features/todolist/ui/card/card-description-area.tsx";
import { ActionButton } from "../shared/ui/action-button.tsx";
import { AppLayout } from "../features/todolist/ui/app-layout.tsx";
import { BoardColumn } from "../features/todolist/ui/column/board-column.tsx";
import { DialogState } from "../shared/lib/dialog/model/types.ts";
import { useCardDrag } from "../features/todolist/model/use-card-drag.ts";
import { useDragColumn } from "../features/todolist/model/use-column-drag.ts";

function App() {
  const { openDialog, setDialogData, data: dialogData } = useDialog<DialogState>();

  const { setShowUnassigned, showUnassigned } = useUnassigned();

  const {
    cards,
    deleteCard,
    setCards,
    isCardEditing,
    createCardColumnId,
    handleEditCard,
    handleAddCard,
    updateCard,
    cardSearchQuery,
    setCardSearchQuery,
    filteredCards,
  } = useCard({ openDialog, setDialogData });

  const { columns, deleteColumn, handleAddColumn, handleUpdateColumn, setColumns } = useColumn({
    openDialog,
    setDialogData,
  });

  const { resetColumnDrag, dragOverColumnId, getColumnDragProps, cardDragOverColumnId } =
    useDragColumn(columns, setColumns, resetCardDragging);

  const { draggedCard, dragOverCardId, getCardDragProps, resetCardDrag } = useCardDrag(
    cards,
    updateCard,
    setCards,
    restColDragging,
    cardDragOverColumnId!,
  );

  function restColDragging() {
    resetColumnDrag();
  }

  function resetCardDragging() {
    resetCardDrag();
  }

  const handleDeleteColumn = async (id: string) => {
    await deleteColumn(id);
    setCards(cards.map((card) => (card.columnId === id ? { ...card, columnId: null } : card)));
  };

  return (
    <>
      <AppLayout
        toolbar={
          <Toolbar
            onAddColumn={handleAddColumn}
            searchQuery={cardSearchQuery}
            setSearchQuery={setCardSearchQuery}
            showUnassigned={showUnassigned}
            setShowUnassigned={setShowUnassigned}
          />
        }
        content={
          <>
            {sortByOrder(columns).map((column) => (
              <BoardColumn
                getDragProps={getColumnDragProps}
                key={column.id}
                draggedCard={draggedCard}
                dragOverColumnId={dragOverColumnId}
                filteredCards={filteredCards}
                column={column}
                header={
                  <ColumnHeader
                    column={column}
                    handleEditColumn={handleUpdateColumn}
                    handleDeleteColumn={handleDeleteColumn}
                  />
                }
                renderCard={(card) => (
                  <TaskCard
                    getDragProps={getCardDragProps}
                    key={card.id}
                    draggedCardId={draggedCard?.id ?? null}
                    dragOverCardId={dragOverCardId}
                    card={card}
                    handleEditCard={handleEditCard}
                    deleteCard={deleteCard}
                  />
                )}
                actions={
                  <ActionButton onClick={() => handleAddCard(column.id)} title={"+ Add Card"} />
                }
              />
            ))}

            {showUnassigned && (
              <UnassignedCards
                columns={columns}
                filteredCards={filteredCards}
                renderCardContent={(card) => (
                  <TaskCard
                    getDragProps={getCardDragProps}
                    key={card.id}
                    draggedCardId={draggedCard?.id ?? null}
                    dragOverCardId={dragOverCardId}
                    card={card}
                    handleEditCard={handleEditCard}
                    deleteCard={deleteCard}
                  />
                )}
              />
            )}
          </>
        }
      />
      <Dialog
        childContent={
          <>
            {(isCardEditing || createCardColumnId) && (
              <>
                <CardDescriptionArea
                  description={dialogData.description}
                  onChange={(v) => setDialogData("description", v)}
                />
                {isCardEditing && (
                  <CardColumnsSelect
                    columns={columns}
                    cardColumnId={dialogData.columnId ?? ""}
                    onChange={(v) => setDialogData("columnId", v)}
                  />
                )}
              </>
            )}
          </>
        }
      />
    </>
  );
}

export default App;
