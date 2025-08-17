import { Search } from "@/shared/ui/Search";
import { BoardColumn } from "./BoardColumn";
import { DragHandle } from "./DragHandle";
import { ActionButtons } from "./ActionButtons";
import { BoardColumnCard } from "./BoardColumnCard";
import { BoardHeader } from "./BoardHeader";

import { useCards } from "../hooks/useCards";
import { useColumns } from "../hooks/useColumns";
import { useDragColumn } from "../hooks/useDragColumn";
import { useDragCard } from "../hooks/useDragCard";
import { useFilter } from "../hooks/useFilter";
import { useUnassigned } from "../hooks/useUnassigned";

import { globalEventEmmiter } from "@/interfaces/event";

export function BoardView() {
  const { cards, setCards, updateCard, deleteCard } = useCards();

  const { columns, setColumns, deleteColumn } = useColumns({
    cards,
    setCards,
  });

  const {
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleDragColumnEnd,
  } = useDragColumn({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleDragCardEnd,
  } = useDragCard({ cards, setCards, updateCard });

  const { showUnassigned, setShowUnassigned } = useUnassigned();

  const {
    searchQuery,
    setSearchQuery,
    allFilteredCards,
    sortedColumns,
    getColumnCards,
  } = useFilter({ cards, columns });

  const handleDragEnd = () => {
    handleDragCardEnd();
    handleDragColumnEnd();
  };

  return (
    <>
      <BoardHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showUnassigned={showUnassigned}
        setShowUnassigned={setShowUnassigned}
      />

      <div className="flex gap-4 overflow-x-auto">
        {sortedColumns.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            onDragStart={(e) => handleColumnDragStart(e, column)}
            onDragOver={(e) => handleColumnDragOver(e, column.id)}
            onDrop={(e) => handleColumnDrop(e, column.id)}
            onDragEnd={handleDragEnd}
            onDragCardOver={(e) => handleCardDragOver(e, column.id)}
            onDragCardDrop={(e) => handleCardDrop(e, column.id)}
            onAdd={() => globalEventEmmiter.emit("openAddCardModal", column.id)}
            dragOverColumnId={dragOverColumnId}
            dragHandle={<DragHandle />}
            cards={getColumnCards(column.id)}
            length={getColumnCards(column.id).length}
            renderCard={(card) => (
              <BoardColumnCard
                key={card.id}
                card={card}
                onDragStart={(e) => handleCardDragStart(e, card)}
                onDragOver={(e) => handleCardDragOver(e, card.id)}
                onDrop={(e) => handleCardDrop(e, column.id, card.id)}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                dragHandle={<DragHandle />}
                onDragEnd={handleDragEnd}
                actionButtons={
                  <ActionButtons
                    onDelete={() => deleteCard(card.id)}
                    onEdit={() =>
                      globalEventEmmiter.emit("openEditCardModal", card)
                    }
                  />
                }
              />
            )}
            renderSearch={(value, onChange) => (
              <Search
                value={value}
                onChange={onChange}
                placeholder="Search in column..."
              />
            )}
            actionButtons={
              <ActionButtons
                onDelete={() => deleteColumn(column.id)}
                onEdit={() =>
                  globalEventEmmiter.emit("openEditColumnModal", column)
                }
              />
            }
          />
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <BoardColumn
            cards={allFilteredCards.filter(
              (card) =>
                card.columnId === null ||
                columns.every((col) => col.id !== card.columnId),
            )}
            length={allFilteredCards.length}
            column={{ id: "unassigned", title: "Unassigned Cards", order: 0 }}
            renderCard={(card) => (
              <BoardColumnCard
                key={card.id}
                card={card}
                onDragStart={(e) => handleCardDragStart(e, card)}
                onDragOver={(e) => handleCardDragOver(e, card.id)}
                onDrop={(e) => handleCardDrop(e, card.id)}
                draggedCard={draggedCard}
                dragOverCardId={dragOverCardId}
                dragHandle={<DragHandle />}
                onDragEnd={handleDragEnd}
                actionButtons={
                  <ActionButtons
                    onEdit={() =>
                      globalEventEmmiter.emit("openEditCardModal", card)
                    }
                    onDelete={() => deleteCard(card.id)}
                  />
                }
              />
            )}
          />
        )}
      </div>
    </>
  );
}
