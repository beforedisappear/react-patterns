import { BoardColumn } from "./components/BoardColumn";
import { Header } from "./components/Header";
import { sortByOrder } from "./utils/sordByOrder";
import { DragAndDrop } from "./components/DragAndDrop";
import { AddColumn } from "./components/AddColumn";
import { ShowUnassigned } from "./components/ShowUnassigned";
import { SearchCards } from "./components/SearchCards";
import { useColumns } from "./hooks/useColumns";
import { useCards } from "./hooks/useCards";
import { useDrag } from "./hooks/useDrag";
import { useModalStore } from "./shared/ui/Modal/store";
import { Modal } from "./shared/ui";
import { UnassignedColumn } from "./components/UnassignedColumn";
import { ColumnForm } from "./components/ColumnForm";
import { CardForm } from "./components/CardForm";
import { PageLayout } from "./layouts/PageLayout";
import { ColumnsLayout } from "./layouts/ColumnsLayout";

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

function App() {
  const { toggleModal } = useModalStore();

  const {
    columns,
    setColumns,
    showUnassigned,
    setShowUnassigned,
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
    activeColumnId,
    setActiveColumnId,
    createColumn,
    updateColumn,
  } = useColumns();

  const {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
    editingCard,
    setEditingCard,
    cardDescription,
    cardTitle,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    filteredCards,
    setSearchQuery,
    searchQuery,
  } = useCards({
    activeColumnId,
  });

  const {
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleCardDragStart,
    handleCardDragOver,
    handleDragEnd,
    handleCardDrop,
    draggedCard,
    dragOverColumnId,
    dragOverCardId,
  } = useDrag({
    columns,
    setColumns,
    setCards,
    updateCard,
    cards,
  });

  return (
    <PageLayout>
      <Header
        leftPart={
          <>
            <AddColumn setIsColumnModalOpen={() => toggleModal("addColumn")} />
            <ShowUnassigned
              setShowUnassigned={setShowUnassigned}
              showUnassigned={showUnassigned}
            />
          </>
        }
        rightPart={
          <SearchCards
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        }
      />

      <ColumnsLayout>
        {sortByOrder(columns).map((column) => (
          <DragAndDrop
            onDragStart={(e) => handleColumnDragStart(e, column)}
            onDragOver={(e) => handleColumnDragOver(e, column.id)}
            onDrop={(e) => handleColumnDrop(e, column.id)}
            onDragEnd={handleDragEnd}
            key={column.id}
          >
            <BoardColumn
              handleCardDragStart={handleCardDragStart}
              setActiveColumnId={setActiveColumnId}
              setEditingColumn={setEditingColumn}
              setEditingCard={setEditingCard}
              draggedCard={draggedCard}
              handleCardDragOver={handleCardDragOver}
              handleCardDrop={handleCardDrop}
              onDragEnd={handleDragEnd}
              column={column}
              setColumns={setColumns}
              columns={columns}
              setCards={setCards}
              cards={cards}
              deleteCard={deleteCard}
              dragOverCardId={dragOverCardId}
              filteredCards={filteredCards}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
            />
          </DragAndDrop>
        ))}
        {showUnassigned && (
          <UnassignedColumn
            handleCardDragStart={handleCardDragStart}
            handleCardDragOver={handleCardDragOver}
            handleCardDrop={handleCardDrop}
            filteredCards={filteredCards}
            columns={columns}
            handleDragEnd={handleDragEnd}
            draggedCard={draggedCard}
            setEditingCard={setEditingCard}
            dragOverCardId={dragOverCardId}
            deleteCard={deleteCard}
          />
        )}
      </ColumnsLayout>

      <Modal
        modalId={editingColumn ? "editColumn" : "addColumn"}
        title={editingColumn ? "Edit Column" : "Add Column"}
        onClose={() => {
          setEditingColumn(null);
        }}
      >
        <ColumnForm
          editingColumn={editingColumn}
          updateColumn={updateColumn}
          columnTitle={columnTitle}
          createColumn={createColumn}
          setEditingColumn={setEditingColumn}
          setColumnTitle={setColumnTitle}
        />
      </Modal>

      <Modal
        modalId={editingCard ? "editCard" : "addCard"}
        title={editingCard ? "Edit Card" : "Add Card"}
        onClose={() => {
          setEditingCard(null);
          setActiveColumnId(null);
        }}
      >
        <CardForm
          editingCard={editingCard}
          updateCard={updateCard}
          cardTitle={cardTitle}
          cardDescription={cardDescription}
          cardColumnId={cardColumnId}
          createCard={createCard}
          setEditingCard={setEditingCard}
          setActiveColumnId={setActiveColumnId}
          setCardTitle={setCardTitle}
          setCardDescription={setCardDescription}
          setCardColumnId={setCardColumnId}
          columns={columns}
          activeColumnId={activeColumnId}
        />
      </Modal>
    </PageLayout>
  );
}

export default App;
