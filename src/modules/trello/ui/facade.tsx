import { Layout } from "./board/layout.tsx";
import { ColumnView } from "./column/column.tsx";
import { ColumnSearch } from "./column/column-search.tsx";
import { AdditionalsColumnActions } from "./column/additional-actions.tsx";
import { ColumnActions } from "./column/actions.tsx";
import { CardView } from "./card/card.tsx";
import { CardActions } from "./card/actions.tsx";
import { useEffect, useState } from "react";
import { Card, Column } from "../domain";
import { BoardActions } from "./board/board-actions.tsx";
import { useColumns } from "../model/columns/use-columns.tsx";
import { useCards } from "../model/cards/use-cards.tsx";
import { useDragColumn } from "../model/columns/use-drag-column.tsx";
import { useDragCard } from "../model/cards/use-drag-card.tsx";

export const API_BASE_URL = "http://localhost:3001";

export const Facade = () => {
  const column = useColumns();
  const columns = column.columns;
  const card = useCards();
  const draggedCard = useDragCard(card.cards, card.getCards);
  const draggedColumns = useDragColumn(columns, column.getColumns);
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const filteredCards = card.cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(column.columns);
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
          onAddColumn={() => setIsColumnModalOpen(true)}
          isShowUnassigned={showUnassigned}
          onShowUnassigned={() => setShowUnassigned(!showUnassigned)}
          onChangeSearchQuery={setSearchQuery}
          searchQuery={searchQuery}
        />
      }
      columns={
        <>
          {sortedColumns.map((col) => (
            <ColumnView
              draggable
              title={col.title}
              onDrop={(e) => draggedColumns.onColumnDrop(col.id)}
              onDragOver={(e) => draggedColumns.onColumnDragOver(col.id)}
              onDragStart={(e) => draggedColumns.onColumnDragStart(col)}
              // onDragEnd={draggedColumns}
              isDraggedColumn={draggedColumns.dragOverColumnId === col.id}
              renderSearch={(onSearch, search) => (
                <ColumnSearch search={search} onSearch={onSearch} />
              )}
              additionalActions={
                <AdditionalsColumnActions
                  onClickAdd={() => {
                    setActiveColumnId(col.id);
                    setIsCardModalOpen(true);
                  }}
                />
              }
              actions={
                <ColumnActions
                  onEditColumn={() => {
                    setEditingColumn(col);
                    setIsColumnModalOpen(true);
                    setActiveColumnId(col.id);
                  }}
                  onDeleteColumn={() => column.deleteColumn(col.id)}
                />
              }
              cards={getColumnCards(col.id).map((item) => (
                <CardView
                  draggable
                  card={item}
                  onDragStart={(e) => draggedCard.onDragStart(e, item)}
                  onDragOver={(e) => draggedCard.onDragOver(e, item.id)}
                  onDrop={(e) => draggedCard.onCardDrop(e, col.id, item.id)}
                  onDragEnd={draggedCard.onDragEnd}
                  isDraggedCard={draggedCard.draggedCard?.id === item.id}
                  isDragOverCard={draggedCard.dragOverCardId === item.id}
                  actions={
                    <CardActions
                      onDeleteCard={() => card.deleteCard(item.id)}
                      onEdit={() => {
                        setEditingCard(item);
                        setIsCardModalOpen(true);
                      }}
                    />
                  }
                />
              ))}
            />
          ))}
          {/* TODO: add unassigned cards */}
          {/*{showUnassigned && (*/}
          {/*  <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">*/}
          {/*    <div className="flex justify-between items-center mb-4">*/}
          {/*      <h2 className="text-lg font-semibold">Unassigned Cards</h2>*/}
          {/*    </div>*/}
          {/*    <div className="space-y-2">*/}
          {/*      {sortByOrder(*/}
          {/*        filteredCards.filter(*/}
          {/*          (card) =>*/}
          {/*            card.columnId === null ||*/}
          {/*            columns.every((col) => col.id !== card.columnId),*/}
          {/*        ),*/}
          {/*      ).map((card) => (*/}
          {/*        <div*/}
          {/*          key={card.id}*/}
          {/*          draggable*/}
          {/*          onDragStart={(e) => handleCardDragStart(e, card)}*/}
          {/*          className="bg-gray-50 p-3 rounded border border-gray-200"*/}
          {/*        >*/}
          {/*          <div className="flex justify-between items-start">*/}
          {/*            <div className="flex gap-2">*/}
          {/*              <div className="cursor-grab active:cursor-grabbing mt-1">*/}
          {/*                <DragHandle />*/}
          {/*              </div>*/}
          {/*              <div>*/}
          {/*                <h3 className="font-medium">{card.title}</h3>*/}
          {/*                <p className="text-sm text-gray-600">*/}
          {/*                  {card.description}*/}
          {/*                </p>*/}
          {/*              </div>*/}
          {/*            </div>*/}
          {/*            <div className="flex gap-2">*/}
          {/*              <button*/}
          {/*                onClick={() => {*/}
          {/*                  setEditingCard(card);*/}
          {/*                  setIsCardModalOpen(true);*/}
          {/*                }}*/}
          {/*                className="text-gray-600 hover:text-gray-800 text-sm"*/}
          {/*              >*/}
          {/*                Edit*/}
          {/*              </button>*/}
          {/*              <button*/}
          {/*                onClick={() => deleteCard(card.id)}*/}
          {/*                className="text-red-600 hover:text-red-800 text-sm"*/}
          {/*              >*/}
          {/*                Delete*/}
          {/*              </button>*/}
          {/*            </div>*/}
          {/*          </div>*/}
          {/*        </div>*/}
          {/*      ))}*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*)}*/}
        </>
      }
      modals={
        <>
          {/*{isColumnModalOpen && (*/}
          {/*  <ColumnModal*/}
          {/*    editingColumn={editingColumn}*/}
          {/*    setEditingColumn={setEditingColumn}*/}
          {/*    setIsColumnModalOpen={setIsColumnModalOpen}*/}
          {/*    columnTitle={columnTitle}*/}
          {/*    setColumnTitle={setColumnTitle}*/}
          {/*    createColumn={(title) =>*/}
          {/*      column.createColumn(title, columns.length)*/}
          {/*    }*/}
          {/*    updateColumn={(title) =>*/}
          {/*      column.updateColumn(*/}
          {/*        activeColumnId,*/}
          {/*        title,*/}
          {/*        columns.find((col) => col.id === activeColumnId)?.order || 0,*/}
          {/*      )*/}
          {/*    }*/}
          {/*    deleteColumn={column.updateColumn}*/}
          {/*  />*/}
          {/*)}*/}

          {/*{isCardModalOpen && (*/}
          {/*  <CardModal*/}
          {/*    columns={columns}*/}
          {/*    editingCard={editingCard}*/}
          {/*    setEditingCard={setEditingCard}*/}
          {/*    setIsCardModalOpen={setIsCardModalOpen}*/}
          {/*    setActiveColumnId={setActiveColumnId}*/}
          {/*    cardTitle={cardTitle}*/}
          {/*    cardDescription={cardDescription}*/}
          {/*    cardColumnId={cardColumnId}*/}
          {/*    setCardTitle={setCardTitle}*/}
          {/*    setCardDescription={setCardDescription}*/}
          {/*    setCardColumnId={setCardColumnId}*/}
          {/*    createCard={card.createCard}*/}
          {/*    activeColumnId={activeColumnId}*/}
          {/*    updateCard={card.updateCard}*/}
          {/*  />*/}
          {/*)}*/}
        </>
      }
    />
  );
};
