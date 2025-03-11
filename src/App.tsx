import { Header } from "./components/Header";
import { sortByOrder } from "./shared/utils/sordByOrder";
import { useModalStore } from "./shared/ui/Modal/store";
import { Modal } from "./shared/ui";
import { PageLayout } from "./layouts/PageLayout";
import { ColumnsLayout } from "./layouts/ColumnsLayout";
import {
  useCards,
  SearchCards,
  CreateCardForm,
  EditCardForm,
} from "@/modules/card";
import { useDrag, DragAndDrop, DragHandle } from "@/modules/drag-and-drop";
import {
  useColumns,
  AddColumn,
  UnassignedColumn,
  CreateColumnForm,
  EditColumnForm,
  ShowUnassigned,
  BoardColumn,
} from "@/modules/column";

export const API_BASE_URL = "http://localhost:3001";

function App() {
  const { toggleModal } = useModalStore();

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
    activeColumnId: "",
  });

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
    deleteColumn,
  } = useColumns({ cards, setCards });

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
              setActiveColumnId={setActiveColumnId}
              setEditingColumn={setEditingColumn}
              setEditingCard={setEditingCard}
              draggedCard={draggedCard}
              onCardDragStart={handleCardDragStart}
              onCardDragOver={handleCardDragOver}
              onCardDrop={handleCardDrop}
              onDragEnd={handleDragEnd}
              column={column}
              deleteColumn={deleteColumn}
              deleteCard={deleteCard}
              dragOverCardId={dragOverCardId}
              filteredCards={filteredCards}
              DraggableContainer={DragAndDrop}
              DragHandle={DragHandle}
              className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
                dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
              }`}
            />
          </DragAndDrop>
        ))}
        {showUnassigned && (
          <UnassignedColumn
            onCardDragStart={handleCardDragStart}
            onCardDragOver={handleCardDragOver}
            onCardDrop={handleCardDrop}
            filteredCards={filteredCards}
            columns={columns}
            handleDragEnd={handleDragEnd}
            draggedCard={draggedCard}
            setEditingCard={setEditingCard}
            dragOverCardId={dragOverCardId}
            deleteCard={deleteCard}
            DraggableContainer={DragAndDrop}
          />
        )}
      </ColumnsLayout>

      {editingColumn ? (
        <Modal
          modalId="editColumn"
          title="Edit Column"
          onClose={() => {
            setEditingColumn(null);
          }}
        >
          <EditColumnForm
            editingColumn={editingColumn}
            updateColumn={updateColumn}
            columnTitle={columnTitle}
            setEditingColumn={setEditingColumn}
            setColumnTitle={setColumnTitle}
          />
        </Modal>
      ) : (
        <Modal modalId="addColumn" title="Add Column">
          <CreateColumnForm createColumn={createColumn} />
        </Modal>
      )}

      {editingCard ? (
        <Modal
          modalId="editCard"
          title="Edit Card"
          onClose={() => {
            setEditingCard(null);
            setActiveColumnId(null);
          }}
        >
          <EditCardForm
            editingCard={editingCard}
            updateCard={updateCard}
            cardTitle={cardTitle}
            cardDescription={cardDescription}
            cardColumnId={cardColumnId}
            setEditingCard={setEditingCard}
            setActiveColumnId={setActiveColumnId}
            setCardDescription={setCardDescription}
            setCardTitle={setCardTitle}
            setCardColumnId={setCardColumnId}
            columns={columns}
            activeColumnId={activeColumnId}
          />
        </Modal>
      ) : (
        <Modal modalId="addCard" title="Add Card">
          <CreateCardForm
            createCard={createCard}
            activeColumnId={activeColumnId}
          />
        </Modal>
      )}
    </PageLayout>
  );
}

export default App;
