import { Header } from "./components/Header";
import { Column } from "./components/Column";
import { CardUnassined } from "./components/CardUnassined";
import { ModalColumnHeader } from "./components/Modals/ModalColumn/ModalColumnHeader";
import { ModalColumnForm } from "./components/Modals/ModalColumn/ModalColumnForm";
import { ModalCardHeader } from "./components/Modals/ModalCard/ModalCardHeader";
import { ModalCardForm } from "./components/Modals/ModalCard/ModalCardForm";
import { DragHandle } from "./components/Draghandle";
import { SearchColumn } from "./components/SearchColumn";
import { useDragColumn } from "./components/hooks/useDragColumn";
import { useDragCard } from "./components/hooks/useDragCard";
import { useColumnActions } from "./components/hooks/useColumnActions";
import { useCardActions } from "./components/hooks/useCardActions";
import { useFetchData } from "./components/hooks/useFetchData";
import { useSearchCards } from "./components/hooks/useSearchCards";
import { useCardEdit } from "./components/hooks/useCardEdit";
import { useColumnEdit } from "./components/hooks/useColumnEdit";
import { useShowUnassined } from "./components/hooks/useShowUnassigned";
import { useModalColumn } from "./components/Modals/ModalColumn/useModalColumn";
import { ModalColumn } from "./components/Modals/ModalColumn/ModalColumn";
import { ModalCard } from "./components/Modals/ModalCard/ModalCard";

function App() {
  const {setIsColumnModalOpen} = useModalColumn()

  useColumnEdit();

  useCardEdit();

  const { createCard, updateCard, deleteCard, cards, setCards } =
    useCardActions();

  const { createColumn, updateColumn, deleteColumn, columns, setColumns } =
    useColumnActions(cards, setCards);

  useFetchData(setColumns, setCards);

  const {
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    dragOverColumnId,
    dragColumnEnd,
  } = useDragColumn(columns, setColumns);

  const {
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    dragCardEnd,
    draggedCard,
  } = useDragCard(cards, setCards, updateCard);

  const {
    setSearchQuery,
    setColumnSearchQueries,
    sortedColumns,
    getColumnCards,
    columnSearchQueries,
    searchQuery,
    sortByOrder,
    filteredCards,
  } = useSearchCards(cards, columns);

  const { showUnassigned, setShowUnassigned } = useShowUnassined();

  const handleDragEnd = () => {
    dragCardEnd();
    dragColumnEnd();
  };

  return (
    <div className="min-h-screen w-400 bg-gray-100 p-8">
      <div className="mb-8">
        <Header
          setIsColumnModalOpen={setIsColumnModalOpen}
          setShowUnassigned={setShowUnassigned}
          showUnassigned={showUnassigned}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="flex gap-4 overflow-x-auto">
          {sortedColumns.map((column) => (
            <Column
              key={column.id}
              column={column}
              handleColumnDragStart={handleColumnDragStart}
              handleColumnDragOver={handleColumnDragOver}
              handleColumnDrop={handleColumnDrop}
              handleDragEnd={handleDragEnd}
              dragOverColumnId={dragOverColumnId}
              setIsColumnModalOpen={setIsColumnModalOpen}
              deleteColumn={deleteColumn}
              draggedCard={draggedCard}
              getColumnCards={getColumnCards}
              handleCardDragOver={handleCardDragOver}
              handleCardDrop={handleCardDrop}
              handleCardDragStart={handleCardDragStart}
              dragOverCardId={dragOverCardId}
              deleteCard={deleteCard}
              cursor={<DragHandle />}
              renderSearch={(columnId) => (
                <SearchColumn
                  columnSearchQueries={columnSearchQueries}
                  setColumnSearchQueries={setColumnSearchQueries}
                  columnId={columnId}
                />
              )}
            />
          ))}

          {showUnassigned && (
            <CardUnassined
              sortByOrder={sortByOrder}
              filteredCards={filteredCards}
              columns={columns}
              handleCardDragStart={handleCardDragStart}
              deleteCard={deleteCard}
              cursor={<DragHandle />}
            />
          )}
        </div>

          <ModalColumn
            modalHeader={
              <ModalColumnHeader/>
            }
            modalForm={
              <ModalColumnForm
                updateColumn={updateColumn}
                createColumn={createColumn}
              />
            }
          />
    
          <ModalCard
            modalHeader={
              <ModalCardHeader/>
            }
            modalForm={
              <ModalCardForm
                updateCard={updateCard}
                createCard={createCard}
                columns={columns}
              />
            }
          />
      </div>
    </div>
  );
}

export default App;
