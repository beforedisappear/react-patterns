import { useState, useEffect } from "react";
import ControlActions from "./components/control-actions";
import CardTtem from "./components/card-item";
import ModalActions from "./components/modal-actions";
import ModalForm from "./components/modal-form";
import Modal from "./components/modal";
import RenderColumnsCard from "./components/render-columns-card";
import Header from "./components/header";
import { useColumns } from "./hooks/use-columns";
import useCards from "./hooks/use-cards";
import useFilters from "./hooks/use-filters";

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

export const API_BASE_URL = "http://localhost:3001";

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
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const {
    searchQuery,
    showUnassigned,
    setSearchQuery,
    setShowUnassigned
  } = useFilters()
 
  const {
    cards,
    isCardModalOpen,
    editingCard,
    draggedCard,
    dragOverCardId,
    cardTitle,
    cardDescription,
    cardColumnId,

    setCards,
    setIsCardModalOpen,
    setEditingCard,
    setDraggedCard,
    setDragOverCardId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,

    fetchCards,
    // createCard,
    // updateCard,
    deleteCard,
    handleCardDragOver,
    handleCardDragStart,
    handleCardDrop,
    handleSubmitCardModal
  } = useCards({ activeColumnId, setActiveColumnId })



  const {
    columns,
    isColumnModalOpen,
    editingColumn,
    // activeColumnId,
    // draggedColumn,
    dragOverColumnId,
    columnTitle,

    // setColumns,
    setIsColumnModalOpen,
    setEditingColumn,
    // setActiveColumnId,
    // setDraggedColumn,
    // setDragOverColumnId,
    setColumnTitle,

    fetchColumns,
    // createColumn,
    // updateColumn,
    deleteColumn,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    handleSubmitColumnModal,
    handleDragEnd,
  } = useColumns({ cards, setCards, setDraggedCard, setDragOverCardId })

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          showUnassigned={showUnassigned}
          searchQuery={searchQuery}
          setIsColumnModalOpen={setIsColumnModalOpen}
          setShowUnassigned={setShowUnassigned}
          setSearchQuery={setSearchQuery}
        />
        <RenderColumnsCard
          cards={cards}
          columns={columns}
          searchQuery={searchQuery}
          handleColumnDragStart={handleColumnDragStart}
          handleColumnDragOver={handleColumnDragOver}
          handleColumnDrop={handleColumnDrop}
          handleDragEnd={handleDragEnd}
          dragHandle={<DragHandle />}
          renderControlActions={(column) => (
            <ControlActions
              item={column}
              setEditing={setEditingColumn}
              deleteItem={deleteColumn}
              setIsModalOpen={setIsColumnModalOpen}
            />
          )}
          handleCardDragOver={handleCardDragOver}
          handleCardDrop={handleCardDrop}
          dragOverColumnId={dragOverColumnId}
          draggedCard={draggedCard}
          renderCardTtem={(card, column) => (
            <CardTtem
              card={card}
              column={column}
              dragHandle={<DragHandle />}
              dragOverCardId={dragOverCardId}
              draggedCard={draggedCard}
              handleCardDragOver={handleCardDragOver}
              handleCardDragStart={handleCardDragStart}
              handleCardDrop={handleCardDrop}
              handleDragEnd={handleDragEnd}
              actions={
                <ControlActions
                  item={card}
                  setEditing={setEditingCard}
                  setIsModalOpen={setIsCardModalOpen}
                  deleteItem={deleteCard}
                />
              }
            />
          )}
          renderButton={(column) => (
            <button
              onClick={() => {
                setActiveColumnId(column.id);
                setIsCardModalOpen(true);
              }}
              className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
            >
              + Add Card
            </button>
          )}

          showUnassigned={showUnassigned}
          renderUnassignedCardTtem={(card) => (
            <CardTtem
              card={card}
              dragHandle={<DragHandle />}
              handleCardDragStart={handleCardDragStart}
              actions={
                <ControlActions
                  item={card}
                  setEditing={setEditingCard}
                  setIsModalOpen={setIsCardModalOpen}
                  deleteItem={deleteCard}
                />
              }

            />
          )}
        />
        {/* Modals */}
        {isColumnModalOpen && (
          <Modal
            editing={editingColumn}
            setModalOpen={setIsColumnModalOpen}
            setEditing={setEditingColumn}
            actions={
              <ModalForm
                handleSubmitModal={handleSubmitColumnModal}
                title={columnTitle}
                setTitle={setColumnTitle}
                actions={
                  <ModalActions
                    editing={editingColumn}
                    setModalOpen={setIsColumnModalOpen}
                    setEditing={setEditingColumn}
                  />
                }
              />
            }
          />
        )}

        {isCardModalOpen && (
          <Modal
            editing={editingCard}
            setModalOpen={setIsCardModalOpen}
            setEditing={setEditingCard}
            setActiveId={setActiveColumnId}
            actions={
              <ModalForm
                columns={columns}
                description={cardDescription}
                editing={editingCard}
                handleSubmitModal={handleSubmitCardModal}
                setColumnId={setCardColumnId}
                setDescription={setCardDescription}
                setTitle={setCardTitle}
                title={cardTitle}
                columnId={cardColumnId}
                actions={
                  <ModalActions
                    editing={editingCard}
                    setEditing={setEditingCard}
                    setModalOpen={setIsCardModalOpen}
                    setActiveColumnId={setActiveColumnId}
                  />
                }
              />
            }
          />

        )}
      </div>
    </div>
  );
}

export default App;
