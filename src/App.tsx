import { useState, useEffect } from "react";
import { CardActions } from "./components/card/card-actions";
import { CardContent } from "./components/card/card-content";
import { ColumnActions } from "./components/column/column-actions";
import { ColumnSearch } from "./components/column/column-search";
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

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

const API_BASE_URL = "http://localhost:3001";

export const DragHandle = () => (
  <svg
    className="w-4 h-4 text-gray-400 cursor-move"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

function App() {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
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
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null);
  const [columnTitle, setColumnTitle] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);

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

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  const fetchCards = async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json();
    setCards(data);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order }),
    });
    const updatedCard = await response.json();
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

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

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    setDraggedColumn(null);
    setDragOverColumnId(null);

    // Update all columns in the backend
    await Promise.all(
      updatedColumns.map((col) =>
        fetch(`${API_BASE_URL}/columns/${col.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );
  };

  const handleCardDragStart = (e: React.DragEvent, card: Card) => {
    e.stopPropagation();
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (
    e: React.DragEvent,

    cardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedCard) {
      if (cardId && draggedCard.id !== cardId) {
        setDragOverCardId(cardId);
      }
      e.dataTransfer.dropEffect = "move";
    }
  };

  const handleCardDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCard) {
      setDragOverCardId(null);
      return;
    }

    // If dropping on the same card, do nothing
    if (targetCardId === draggedCard.id) {
      setDragOverCardId(null);
      return;
    }

    // If dropping in the same column and position, do nothing
    if (
      targetColumnId === draggedCard.columnId &&
      targetCardId === draggedCard.id
    ) {
      setDragOverCardId(null);
      return;
    }

    const targetCards = cards.filter(
      (card) => card.columnId === targetColumnId,
    );
    let newOrder: number;

    if (targetCardId) {
      const targetCard = cards.find((card) => card.id === targetCardId);
      if (targetCard) {
        newOrder = targetCard.order;
        // Update orders of other cards in the column
        await Promise.all(
          cards
            .filter(
              (card) =>
                card.columnId === targetColumnId &&
                card.order >= newOrder &&
                card.id !== draggedCard.id,
            )
            .map((card) =>
              updateCard(
                card.id,
                card.title,
                card.description,
                card.columnId,
                card.order + 1,
              ),
            ),
        );
      } else {
        newOrder = targetCards.length;
      }
    } else {
      // When dropping in an empty column or at the end of a column
      newOrder = targetCards.length;
    }

    // Update the dragged card
    await updateCard(
      draggedCard.id,
      draggedCard.title,
      draggedCard.description,
      targetColumnId,
      newOrder,
    );

    // Update local state
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === draggedCard.id) {
          return { ...card, columnId: targetColumnId, order: newOrder };
        }
        if (
          card.columnId === targetColumnId &&
          card.order >= newOrder &&
          card.id !== draggedCard.id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
      return updatedCards;
    });

    setDraggedCard(null);
    setDragOverCardId(null);
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  const handleEditColumn = (column: Column) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };
  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const toggleUnassignedColumn = () => setShowUnassigned(!showUnassigned);

  const handleOpenColumnModal = () => setIsColumnModalOpen(true);
  const handleOpenCardModal = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  const handleCloseColumnModal = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };
  const handleCloseCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const columnFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }

    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };
  const cardFormSubmit = (e: React.FormEvent) => {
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
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  return (
    <Root>
      <Header
        headerActions={
          <HeaderActions
            showUnassigned={showUnassigned}
            onOpenColumnModal={handleOpenColumnModal}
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
        assignedColumns={sortedColumns.map((column) => (
          <DraggableColumn
            key={column.id}
            column={column}
            isDraggingOverColumn={dragOverColumnId === column.id}
            columnHeader={
              <ColumnHeader
                columnTitle={column.title}
                columnActions={
                  <ColumnActions
                    column={column}
                    onDeleteColumn={deleteColumn}
                    onEditColumn={handleEditColumn}
                  />
                }
              />
            }
            columnSearch={
              <ColumnSearch
                columnId={column.id}
                columnSearchQueries={columnSearchQueries}
                setColumnSearchQueries={setColumnSearchQueries}
              />
            }
            cards={
              <DraggableCardsList
                isEmptyListWhileDragging={
                  !!draggedCard && getColumnCards(column.id).length === 0
                }
                columnId={column.id}
                list={getColumnCards(column.id).map((card) => (
                  <AssignedCard
                    key={card.id}
                    isDraggedCard={draggedCard?.id === card.id}
                    isDragOverCard={dragOverCardId === card.id}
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
                        onEditCard={handleEditCard}
                        onDeleteCard={deleteCard}
                      />
                    }
                    dragHandlers={{
                      handleCardDragStart,
                      handleCardDragOver,
                      handleCardDrop,
                      handleDragEnd,
                    }}
                  />
                ))}
                dragHandlers={{
                  handleCardDragOver,
                  handleCardDrop,
                }}
              />
            }
            addCardButton={
              <AddCardButton
                onCreateCard={() => handleOpenCardModal(column.id)}
              />
            }
            dragHandlers={{
              handleColumnDragStart,
              handleColumnDragOver,
              handleColumnDrop,
              handleDragEnd,
            }}
          />
        ))}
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
                        onDragStart: (e) => handleCardDragStart(e, card),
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
                          onEditCard={handleEditCard}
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
      {isColumnModalOpen && (
        <Modal>
          <ModalContent
            modalHeader={
              <ModalHeader
                title={editingColumn ? "Edit Column" : "Add Column"}
                handleClose={handleCloseColumnModal}
              />
            }
            modalForm={
              <ModalForm
                formFields={
                  <ColumnFormFields
                    formData={{ columnTitle }}
                    setFormData={{ setColumnTitle }}
                  />
                }
                formActions={
                  <ModalFormActions
                    isEditing={!!editingColumn}
                    handleClose={handleCloseColumnModal}
                  />
                }
                handleFormSubmit={columnFormSubmit}
              />
            }
          />
        </Modal>
      )}

      {isCardModalOpen && (
        <Modal>
          <ModalContent
            modalHeader={
              <ModalHeader
                title={editingCard ? "Edit Card" : "Add Card"}
                handleClose={handleCloseCardModal}
              />
            }
            modalForm={
              <ModalForm
                formFields={
                  <CardFormFields
                    isEditing={!!editingCard}
                    formData={{
                      cardTitle,
                      cardDescription,
                      cardColumnId,
                    }}
                    setFormData={{
                      setCardTitle,
                      setCardDescription,
                      setCardColumnId,
                    }}
                    columns={columns}
                  />
                }
                formActions={
                  <ModalFormActions
                    isEditing={!!editingCard}
                    handleClose={handleCloseCardModal}
                  />
                }
                handleFormSubmit={cardFormSubmit}
              />
            }
          />
        </Modal>
      )}
    </Root>
  );
}

export default App;
