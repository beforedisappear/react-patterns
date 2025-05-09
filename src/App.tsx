import { useEffect, useState } from "react";
import Search from "./components/Search.tsx";
import Card from "./components/Card.tsx";
import Modal from "./components/Modal.tsx";
import Header from "./components/Header.tsx";
import ColumnsWrapper from "./components/ColumnsWrapper.tsx";
import DragNDropWrapper from "./components/DragNDropWrapper.tsx";
import UnassignedColumnsList from "./components/UnassignedColumnsList.tsx";
import MainWrapper from "./components/MainWrapper.tsx";
import Column from "./components/Column.tsx";
import {
  getFilteredCards,
  handleCardDragStart,
  sortByOrder,
} from "./helper.ts";

export interface ICard {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface IColumn {
  id: string;
  title: string;
  order: number;
}

const API_BASE_URL = "http://localhost:3001";

function App() {
  const [columns, setColumns] = useState<IColumn[]>([]);
  const [cards, setCards] = useState<ICard[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<IColumn | null>(null);
  const [editingCard, setEditingCard] = useState<ICard | null>(null);
  const activeColumnIdState = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = activeColumnIdState;
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [draggedCard, setDraggedCard] = useState<ICard | null>(null);
  const columnTitleState = useState("");
  const [columnTitle, setColumnTitle] = columnTitleState;
  const cardTitleState = useState("");
  const [cardTitle, setCardTitle] = cardTitleState;
  const cardDescriptionState = useState("");
  const [cardDescription, setCardDescription] = cardDescriptionState;
  const cardColumnIdState = useState<string>("");
  const [cardColumnId, setCardColumnId] = cardColumnIdState;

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

  const handleDeleteCard = async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter((card) => card.id !== id));
  };

  const sortedColumns = sortByOrder(columns);

  const handleEditCard = (card: ICard) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const handleCardModalClose = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const handleColumnModalClose = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  const handleSubmitCard = (e: React.FormEvent<HTMLFormElement>) => {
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

  const handleSubmitColumn = (e: React.FormEvent<HTMLFormElement>) => {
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

  const handleCardModalCancel = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const handleColumnModalCancel = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  const cardSearchClasses =
    "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <MainWrapper>
      <Header
        setIsColumnModalOpen={setIsColumnModalOpen}
        setShowUnassigned={setShowUnassigned}
        showUnassigned={showUnassigned}
        search={
          <Search
            onSearch={(e) => setSearchQuery(e.target.value)}
            id=""
            placeHolder="Search cards..."
            className={cardSearchClasses}
          />
        }
      />
      <ColumnsWrapper
        columns={sortedColumns.map((column) => {
          return (
            <Column
              column={column}
              columns={columns}
              setColumns={setColumns}
              cards={cards}
              setCards={setCards}
              setEditingColumn={setEditingColumn}
              setIsColumnModalOpen={setIsColumnModalOpen}
              searchQuery={searchQuery}
              draggedCard={draggedCard}
              setDraggedCard={setDraggedCard}
              onEditCard={handleEditCard}
              onDeleteCard={handleDeleteCard}
              setActiveColumnId={setActiveColumnId}
              setIsCardModalOpen={setIsCardModalOpen}
            />
          );
        })}
        unassignedColumns={
          showUnassigned && (
            <UnassignedColumnsList
              cards={sortByOrder(
                getFilteredCards(cards, searchQuery).filter(
                  (card) =>
                    card.columnId === null ||
                    columns.every((col) => col.id !== card.columnId),
                ),
              ).map((card) => (
                <DragNDropWrapper
                  key={card.id}
                  className="bg-gray-50 p-3 rounded border border-gray-200"
                  onDragStart={(e) =>
                    handleCardDragStart(e, card, setDraggedCard)
                  }
                >
                  <Card
                    card={card}
                    onDeleteCard={handleDeleteCard}
                    onEditCard={handleEditCard}
                  />
                </DragNDropWrapper>
              ))}
            />
          )
        }
      />

      {/* Modals */}
      {isColumnModalOpen && (
        <Modal
          onModalClose={handleColumnModalClose}
          type={"ColumnHeader"}
          onCancel={handleColumnModalCancel}
          onSubmitCard={handleSubmitColumn}
          editing={editingColumn}
          titleState={columnTitleState}
        />
      )}

      {isCardModalOpen && (
        <Modal
          cardColumnIdState={cardColumnIdState}
          columns={columns}
          onModalClose={handleCardModalClose}
          type={"Card"}
          onCancel={handleCardModalCancel}
          onSubmitCard={handleSubmitCard}
          editing={editingCard}
          titleState={cardTitleState}
          cardDescriptionState={cardDescriptionState}
        />
      )}
    </MainWrapper>
  );
}

export default App;
