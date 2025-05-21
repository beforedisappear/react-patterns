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
  sortByOrder,
} from "./helper.ts";
import { useColumns } from "./hooks/useColumns.ts";
import { useCards } from "./hooks/useCards.ts";
import useModals from "./hooks/useModals.ts";
import useDragAndDrop from "./hooks/useDragAndDrop.ts";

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

export const API_BASE_URL = "http://localhost:3001";

function App() {
  const [draggedCard, setDraggedCard] = useState<ICard | null>(null);
  const [draggedColumn, setDraggedColumn] = useState<IColumn | null>(null);
  const { cards, setCards, deleteCard, updateCard, createCard } = useCards();

  const { columns, setColumns, sortedColumns, deleteColumn, updateColumn, createColumn } = useColumns({deleteCard})

  const {
    isColumnModalOpen, submitColumn, columnModalClose, columnModalCancel, columnTitleState, editingColumn,
    isCardModalOpen, cardModalClose, cardModalCancel, onCardModalOpen, submitCard, onAddColumnModalOpen,
    cardColumnIdState, editingCard, cardTitleState, cardDescriptionState, onColumnModalOpen, onCreatingCardModalOpen,
  } = useModals({ createColumn, updateColumn, updateCard, createCard })

  const { handleCardDragStart } = useDragAndDrop({
    columns, cards, setColumns, setCards, updateCard, draggedCard, setDraggedCard, draggedColumn, setDraggedColumn })

  const [searchQuery, setSearchQuery] = useState("");

  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  const cardSearchClasses =
    "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <MainWrapper>
      <Header
        onAddColumn={onAddColumnModalOpen}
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
              deleteColumn={deleteColumn}
              setColumns={setColumns}
              cards={cards}
              setCards={setCards}
              searchQuery={searchQuery}
              onEditCard={onCardModalOpen}
              onDeleteCard={deleteCard}
              updateCard={updateCard}
              onColumnModalOpen={onColumnModalOpen}
              onCreatingCardModalOpen={onCreatingCardModalOpen}
              draggedCard={draggedCard}
              setDraggedCard={setDraggedCard}
              draggedColumn={draggedColumn}
              setDraggedColumn={setDraggedColumn}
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
                    handleCardDragStart(e, card)
                  }
                >
                  <Card
                    card={card}
                    onDeleteCard={deleteCard}
                    onEditCard={onCardModalOpen}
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
          onModalClose={columnModalClose}
          type={"ColumnHeader"}
          onCancel={columnModalCancel}
          onSubmitCard={submitColumn}
          editing={editingColumn}
          titleState={columnTitleState}
        />
      )}

      {isCardModalOpen && (
        <Modal
          cardColumnIdState={cardColumnIdState}
          columns={columns}
          onModalClose={cardModalClose}
          type={"Card"}
          onCancel={cardModalCancel}
          onSubmitCard={submitCard}
          editing={editingCard}
          titleState={cardTitleState}
          cardDescriptionState={cardDescriptionState}
        />
      )}
    </MainWrapper>
  );
}

export default App;
