import { useState, useEffect } from "react";
import { useDnd } from "./hooks/use-dnd";
import { Column, useColumns } from "./hooks/use-columns";
import { Card, useCards } from "./hooks/use-cards";
import { Header } from "./components/header";
import { HeaderActions } from "./components/header-actions";
import { HeaderSearch } from "./components/header-search";
import { Layout } from "./components/layout";
import { ColumnHeader } from "./components/column-header";
import { ColumnActionsHeader } from "./components/column-actions-header";
import { ColumnSearch } from "./components/column-search";
import { CardBody } from "./components/card-body";
import { CardActions } from "./components/card-actions";
import { ColumnActionsFooter } from "./components/column-actions-footer";
import { ColumnItem } from "./components/column-item";
import { ColumnsList } from "./components/columns-list";
import { CardItem } from "./components/card-item";
import { ColumnContentLayout } from "./components/column-content-layout";
import { ColumnItemUnassigned } from "./components/column-item-unassigned";
import { ColumnForm } from "./components/column-form";
import { Modal } from "./components/modal";
import { CardForm } from "./components/card-form";

function App() {
  const {
    cards,
    editingCard,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    selectEditingCard,
  } = useCards();

  const {
    columns,
    editingColumn,
    activeColumnId,
    createColumn,
    updateColumn,
    deleteColumn,
    moveColumns,
    selectEditingColumn,
    selectActiveColumnId,
  } = useColumns({
    moveCardsToUnassignedColumn,
  });

  const dnd = useDnd();

  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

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

  const handleColumnDragStart = (column: Column) => {
    dnd.selectDraggedColumn(column);
  };

  const handleColumnDragOver = (overColumnId: string) => {
    if (!dnd.draggedColumn || dnd.draggedColumn.id === overColumnId) {
      dnd.selectDragOverColumnId(null);
    }
    dnd.selectDragOverColumnId(overColumnId);
  };

  const handleColumnDrop = async (targetColumnId: string) => {
    if (!dnd.draggedColumn || dnd.draggedColumn.id === targetColumnId) {
      dnd.resetDnd();
      return;
    }

    await moveColumns(dnd.draggedColumn.id, targetColumnId);

    dnd.resetDnd();
  };
  const handleCardDragStart = (card: Card) => {
    dnd.selectDraggedCard(card);
  };

  const handleCardDragOver = (overCardId: string | null) => {
    if (!dnd.draggedCard || dnd.draggedCard.id === overCardId) {
      dnd.selectDragOverCardId(null);
      return;
    }
    dnd.selectDragOverCardId(overCardId);
  };

  const handleCardDrop = async (
    targetCardId: string | null,
    targetColumnId: string,
  ) => {
    if (!dnd.draggedCard || dnd.draggedCard.id === targetCardId) {
      dnd.resetDnd();
      return;
    }

    await moveCards(dnd.draggedCard, targetCardId, targetColumnId);

    dnd.resetDnd();
  };

  const handleDragEnd = () => {
    dnd.resetDnd();
  };

  return (
    <Layout>
      <Header>
        <HeaderActions
          showUnassigned={showUnassigned}
          onAddColumn={() => setIsColumnModalOpen(true)}
          onShowUnassigned={() => setShowUnassigned(!showUnassigned)}
        />
        <HeaderSearch searchQuery={searchQuery} onSearch={setSearchQuery} />
      </Header>

      <ColumnsList>
        {sortedColumns.map((column) => (
          <ColumnItem
            key={column.id}
            isDragOver={
              !!dnd.draggedColumn &&
              dnd.draggedColumn.id !== column.id &&
              dnd.dragOverColumnId === column.id
            }
            onDragStart={() => handleColumnDragStart(column)}
            onDragOver={() => handleColumnDragOver(column.id)}
            onDrop={() => handleColumnDrop(column.id)}
            onDragEnd={handleDragEnd}
          >
            <ColumnHeader
              title={column.title}
              actions={
                <ColumnActionsHeader
                  onEdit={() => {
                    selectEditingColumn(column);
                    setIsColumnModalOpen(true);
                  }}
                  onDelete={() => {
                    deleteColumn(column.id);
                  }}
                />
              }
            />

            <ColumnSearch
              value={columnSearchQueries[column.id] || ""}
              onSearch={(query) =>
                setColumnSearchQueries((prev) => ({
                  ...prev,
                  [column.id]: query,
                }))
              }
            />
            <ColumnContentLayout
              isEmptyDropContent={
                !!dnd.draggedCard && getColumnCards(column.id).length === 0
              }
              onDragOver={() => handleCardDragOver(null)}
              onDrop={() => handleCardDrop(null, column.id)}
            >
              {getColumnCards(column.id).map((card) => (
                <CardItem
                  key={card.id}
                  isDraggedCard={dnd.draggedCard?.id === card.id}
                  isDragOverCard={dnd.dragOverCardId === card.id}
                  onDragStart={() => handleCardDragStart(card)}
                  onDragOver={() => handleCardDragOver(card.id)}
                  onDrop={() => handleCardDrop(card.id, column.id)}
                  onDragEnd={handleDragEnd}
                >
                  <CardBody
                    title={card.title}
                    description={card.description}
                    actions={
                      <CardActions
                        onEdit={() => {
                          selectEditingCard(card);
                          setIsCardModalOpen(true);
                        }}
                        onDelete={() => deleteCard(card.id)}
                      />
                    }
                  />
                </CardItem>
              ))}
              <ColumnActionsFooter
                onAddCard={() => {
                  selectActiveColumnId(column.id);
                  setIsCardModalOpen(true);
                }}
              />
            </ColumnContentLayout>
          </ColumnItem>
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <ColumnItemUnassigned>
            {sortByOrder(
              filteredCards.filter(
                (card) =>
                  card.columnId === null ||
                  columns.every((col) => col.id !== card.columnId),
              ),
            ).map((card) => (
              <CardItem
                key={card.id}
                onDragStart={() => handleCardDragStart(card)}
              >
                <CardBody
                  title={card.title}
                  description={card.description}
                  actions={
                    <CardActions
                      onEdit={() => {
                        selectEditingCard(card);
                        setIsCardModalOpen(true);
                      }}
                      onDelete={() => deleteCard(card.id)}
                    />
                  }
                />
              </CardItem>
            ))}
          </ColumnItemUnassigned>
        )}
      </ColumnsList>

      {/* Modals */}
      {isColumnModalOpen && (
        <Modal
          title={editingColumn ? "Edit Column" : "Add Column"}
          onCancel={() => {
            setIsColumnModalOpen(false);
            selectEditingColumn(null);
          }}
        >
          <ColumnForm
            editingColumn={editingColumn}
            onUpdate={updateColumn}
            onCreate={createColumn}
            onCancel={() => {
              setIsColumnModalOpen(false);
              selectEditingColumn(null);
            }}
          />
        </Modal>
      )}

      {isCardModalOpen && (
        <Modal
          title={editingCard ? "Edit Card" : "Add Card"}
          onCancel={() => {
            setIsCardModalOpen(false);
            selectEditingCard(null);
            selectActiveColumnId(null);
          }}
        >
          <CardForm
            editingCard={editingCard}
            activeColumnId={activeColumnId}
            columns={columns}
            onUpdate={(card) => updateCard(card)}
            onCreate={(card) => createCard(card)}
            onCancel={() => {
              setIsCardModalOpen(false);
              selectEditingCard(null);
              selectActiveColumnId(null);
              // setCardTitle("");
              // setCardDescription("");
              // setCardColumnId("");
            }}
          />
          {/* <form
            onSubmit={(e) => {
              e.preventDefault();
              const columnId = editingCard ? cardColumnId : activeColumnId;

              if (editingCard) {
                updateCard(
                  editingCard.id,
                  cardTitle,
                  cardDescription,
                  columnId === "" ? null : columnId,
                  editingCard.order,
                );
              } else {
                if (!columnId) {
                  return;
                }
                createCard(columnId, cardTitle, cardDescription);
              }

              setIsCardModalOpen(false);
              selectEditingCard(null);
              selectActiveColumnId(null);
              setCardTitle("");
              setCardDescription("");
              setCardColumnId("");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                required
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                value={cardDescription}
                onChange={(e) => setCardDescription(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                rows={3}
                required
              />
            </div>
            {editingCard && (
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Column
                </label>
                <select
                  value={cardColumnId}
                  onChange={(e) => setCardColumnId(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="">No Column</option>
                  {columns.map((column) => (
                    <option key={column.id} value={column.id}>
                      {column.title}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsCardModalOpen(false);
                  selectEditingCard(null);
                  selectActiveColumnId(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                {editingCard ? "Update" : "Create"}
              </button>
            </div>
          </form> */}
        </Modal>
      )}
    </Layout>
  );
}

export default App;
