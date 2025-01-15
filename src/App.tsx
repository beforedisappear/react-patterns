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
import { useSearch } from "./hooks/use-search";
import { useModal } from "./hooks/use-modal";

function App() {
  const {
    searchQuery,
    columnSearchQueries,
    setSearchQuery,
    setColumnSearchQueries,
  } = useSearch();

  const {
    cards,
    editingCard,
    createCard,
    updateCard,
    deleteCard,
    moveCardsToUnassignedColumn,
    moveCards,
    selectEditingCard,
    getColumnCards,
  } = useCards({ searchQuery, columnSearchQueries });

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

  const {
    isCardModalOpen,
    isColumnModalOpen,
    openCardModal,
    closeCardModal,
    openColumnModal,
    closeColumnModal,
  } = useModal();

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
          onAddColumn={openColumnModal}
          onShowUnassigned={() => setShowUnassigned(!showUnassigned)}
        />
        <HeaderSearch searchQuery={searchQuery} onSearch={setSearchQuery} />
      </Header>

      <ColumnsList>
        {columns.map((column) => (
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
                    openColumnModal();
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
                          openCardModal();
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
                  openCardModal();
                }}
              />
            </ColumnContentLayout>
          </ColumnItem>
        ))}

        {/* Unassigned Cards */}
        {showUnassigned && (
          <ColumnItemUnassigned>
            {sortByOrder(
              cards.filter(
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
                        openCardModal();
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
            closeColumnModal();
            selectEditingColumn(null);
          }}
        >
          <ColumnForm
            editingColumn={editingColumn}
            onUpdate={updateColumn}
            onCreate={createColumn}
            onCancel={() => {
              closeColumnModal();
              selectEditingColumn(null);
            }}
          />
        </Modal>
      )}

      {isCardModalOpen && (
        <Modal
          title={editingCard ? "Edit Card" : "Add Card"}
          onCancel={() => {
            closeCardModal();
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
              closeCardModal();
              selectEditingCard(null);
              selectActiveColumnId(null);
            }}
          />
        </Modal>
      )}
    </Layout>
  );
}

export default App;
