import { Layout } from "./board/layout.tsx";
import { ColumnView } from "./column/column.tsx";
import { ColumnSearch } from "./column/column-search.tsx";
import { CardView } from "./card/card.tsx";
import { useState } from "react";
import { BoardActions } from "./board/board-actions.tsx";
import { useColumns } from "../model/use-columns.tsx";
import { useCards } from "../model/use-cards.tsx";
import { useDragColumn } from "../vm/use-drag-column.tsx";
import { useDragCard } from "../vm/use-drag-card.tsx";
import { Button } from "../../../../shared/ui/button.tsx";
import { useShowUnassigned } from "../vm/use-show-unassigned.tsx";
import { AddColumnForm } from "../../board-modal/column/ui/add-column-form.tsx";
import { useColumnModalOpen } from "../../board-modal/column/model/use-column-modal-open.tsx";
import { UpdateColumnForm } from "../../board-modal/column/ui/update-column-form.tsx";
import { useCardModalOpen } from "../../board-modal/card/model/use-card-modal-open.tsx";
import { AddCardForm } from "../../board-modal/card/ui/add-card-form.tsx";
import { UpdateCardForm } from "../../board-modal/card/ui/update-card-form.tsx";

export const API_BASE_URL = "http://localhost:3001";

const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
  return [...items].sort((a, b) => a.order - b.order);
};

export const Facade = () => {
  const { columns, moveColumn, deleteColumn, createColumn, updateColumn } =
    useColumns();
  const { cards, moveCard, deleteCard, createCard, updateCard } = useCards();
  const draggedCard = useDragCard(cards, moveCard);
  const draggedColumns = useDragColumn(columns, moveColumn);
  const { showUnassigned, toggleShowUnassigned } = useShowUnassigned();
  const { onEditColumnClick, onAddColumnClick } = useColumnModalOpen();
  const { onAddCard, onEditCard } = useCardModalOpen();

  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return (
    <Layout
      actions={
        <BoardActions
          onAddColumn={onAddColumnClick}
          isShowUnassigned={showUnassigned}
          onShowUnassigned={toggleShowUnassigned}
          onChangeSearchQuery={setSearchQuery}
          searchQuery={searchQuery}
        />
      }
      columns={
        <>
          {sortedColumns.map((col) => (
            <ColumnView
              draggable
              key={col.id}
              title={col.title}
              onDragStart={(e) => draggedColumns.onColumnDragStart(e, col.id)}
              onDragOver={(e) => draggedColumns.onColumnDragOver(e, col.id)}
              onDrop={(e) => draggedColumns.onColumnDrop(e, col.id)}
              onDragEnd={draggedColumns.onColumnDragEnd}
              isDraggedColumn={draggedColumns.dragOverColumnId === col.id}
              renderSearch={(onSearch, search) => (
                <ColumnSearch search={search} onSearch={onSearch} />
              )}
              actions={
                <>
                  <Button onClick={() => onEditColumnClick(col.id)}>
                    Edit
                  </Button>
                  <Button
                    variant={"danger"}
                    onClick={() => deleteColumn(col.id)}
                  >
                    Delete
                  </Button>
                </>
              }
              additionalActions={
                <Button onClick={() => onAddCard(col.id)}>+ Add Card</Button>
              }
              cards={getColumnCards(col.id).map((card) => (
                <CardView
                  key={card.id}
                  draggable
                  card={card}
                  onDragStart={(e) => draggedCard.onDragStart(e, card.id)}
                  onDragOver={(e) => draggedCard.onDragOver(e, card.id)}
                  onDrop={(e) => draggedCard.onCardDrop(e, col.id, card.id)}
                  onDragEnd={draggedCard.onDragEnd}
                  isDraggedCard={draggedCard.draggedCardId === card.id}
                  isDragOverCard={draggedCard.dragOverCardId === card.id}
                  actions={
                    <>
                      <Button
                        onClick={() => onEditCard(card.id, card.columnId)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant={"danger"}
                        onClick={() => deleteCard(card.id)}
                      >
                        Delete
                      </Button>
                    </>
                  }
                />
              ))}
            />
          ))}
          {showUnassigned && (
            <ColumnView
              title={"Unassigned Cards"}
              cards={sortByOrder(filteredCards)
                .filter(
                  (card) =>
                    card.columnId === null ||
                    columns.every((col) => col.id !== card.columnId),
                )
                .map((card) => (
                  <CardView
                    draggable
                    key={card.id}
                    card={card}
                    onDragStart={(e) => draggedCard.onDragStart(e, card.id)}
                    isDraggedCard={draggedCard.draggedCardId === card.id}
                    isDragOverCard={draggedCard.dragOverCardId === card.id}
                    actions={
                      <>
                        <Button
                          onClick={() => onEditCard(card.id, card.columnId)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant={"danger"}
                          onClick={() => deleteCard(card.id)}
                        >
                          Delete
                        </Button>
                      </>
                    }
                  />
                ))}
            />
          )}
        </>
      }
      modals={
        <>
          <AddCardForm createCard={createCard} />
          <AddColumnForm onAddColumn={() => console.log(123)} />
          <UpdateColumnForm onUpdateColumn={updateColumn} />
          <UpdateCardForm updateCard={updateCard} columns={columns} />
        </>
      }
    />
  );
};
