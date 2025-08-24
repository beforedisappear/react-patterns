import { Search } from "@/shared/ui/Search";
import { BoardColumn } from "../ui/BoardColumn";
import { DragHandle } from "../ui/DragHandle";
import { ActionButtons } from "../ui/ActionButtons";
import { BoardColumnCard } from "../ui/BoardColumnCard";
import { BoardHeader } from "../ui/BoardHeader";

import { useCards, useColumns } from "@/services/board";
import { useDragColumn } from "../viewModel/useDragColumn";
import { useDragCard } from "../viewModel/useDragCard";
import { useFilter } from "../model/useFilter";
import { useUnassigned } from "../model/useUnassigned";

import { globalEventEmmiter } from "@/kernel/events";
import { getUnassignedCards } from "../domain/card";

export function Board() {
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
    handleColumnDragEnd,
  } = useDragColumn({ columns, setColumns });

  const {
    draggedCard,
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleCardDragEnd,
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
    handleCardDragEnd();
    handleColumnDragEnd();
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
            cards={getUnassignedCards(allFilteredCards, columns)}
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
