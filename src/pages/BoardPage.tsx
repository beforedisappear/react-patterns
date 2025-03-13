import { Header } from "@/shared/components/Header";
import {
  CreateCardForm,
  EditCardForm,
  SearchCards,
  useDragCards,
} from "@/entities/Card";
import { useCards } from "@/entities/Card";
import {
  AddColumn,
  BoardColumn,
  EditColumnForm,
  CreateColumnForm,
  ShowUnassigned,
  UnassignedColumn,
  useColumns,
  useDragColumns,
} from "@/entities/Column";
import { ColumnsLayout } from "@/shared/layouts/ColumnsLayout";
import { PageLayout } from "@/shared/layouts/PageLayout";
import { DragHandle, DragAndDrop } from "@/shared/ui/DragAndDrop";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { useModalStore } from "@/shared/ui/Modal";
import { sortByOrder } from "@/shared/utils/sordByOrder";
import { useNavigate } from "react-router";

function BoardPage() {
  const { toggleModal } = useModalStore();
  const navigate = useNavigate();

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
    handleDragColumnEnd,
    dragOverColumnId,
  } = useDragColumns({ columns, setColumns });
  const {
    handleCardDragStart,
    handleCardDragOver,
    handleDragCardEnd,
    handleCardDrop,
    draggedCard,
    dragOverCardId,
  } = useDragCards({ setCards, updateCard, cards });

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
            <Button varinat="primary" onClick={() => navigate("users")}>
              Команда
            </Button>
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
            onDragEnd={() => {
              handleDragColumnEnd();
              handleDragCardEnd();
            }}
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
              onDragEnd={() => {
                handleDragColumnEnd();
                handleDragCardEnd();
              }}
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
            handleDragEnd={() => {
              handleDragColumnEnd();
              handleDragCardEnd();
            }}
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

export default BoardPage;
