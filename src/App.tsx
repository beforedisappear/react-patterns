import { Header } from "./header/Header";
import { Column } from "./column/components/Column";
import { CardUnassined } from "./card/components/CardUnassined";
import { ModalColumnHeader } from "./modals/modalColumn/components/ModalColumnHeader";
import { ModalColumnForm } from "./modals/modalColumn/components/ModalColumnForm";
import { ModalCardForm } from "./modals/modalCard/components/ModalCardForm";
import { DragHandle } from "./modals/shared/Draghandle";
import { SearchColumn } from "./column/components/SearchColumn";
import { useDragColumn } from "./column/hooks/useDragColumn";
import { useDragCard } from "./card/hooks/useDragCard";
import { useColumnActions } from "./column/hooks/useColumnActions";
import { useCardActions } from "./card/hooks/useCardActions";
import { useSearchCards } from "./card/hooks/useSearchCards";
import { useCardEdit } from "./card/hooks/useCardEdit";
import { useColumnEdit } from "./column/hooks/useColumnEdit";
import { useShowUnassined } from "./card/hooks/useShowUnassigned";
import { useModalColumn } from "./modals/modalColumn/hooks/useModalColumn";
import { ModalColumn } from "./modals/modalColumn/components/ModalColumn";
import { ModalCard } from "./modals/modalCard/components/ModalCard";
import { Layout } from "./router/components/Layout";
import ColumnList from "./column/components/ColumnList";
import { ModalCardHeader } from "./modals/modalCard/components/ModalCardHeader";

function App() {
  const { setIsColumnModalOpen } = useModalColumn();

  useColumnEdit();

  useCardEdit();

  const { createCard, updateCard, deleteCard, cards, setCards } =
    useCardActions();

  const { createColumn, updateColumn, deleteColumn, columns, setColumns } =
    useColumnActions(cards, setCards);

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
    <Layout>
      <Header
        setIsColumnModalOpen={setIsColumnModalOpen}
        setShowUnassigned={setShowUnassigned}
        showUnassigned={showUnassigned}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ColumnList>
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
      </ColumnList>
      <ModalColumn
        modalHeader={<ModalColumnHeader />}
        modalForm={
          <ModalColumnForm
            updateColumn={updateColumn}
            createColumn={createColumn}
          />
        }
      />
      <ModalCard
        modalHeader={<ModalCardHeader />}
        modalForm={
          <ModalCardForm
            updateCard={updateCard}
            createCard={createCard}
            columns={columns}
          />
        }
      />
    </Layout>
  );
}

export default App;
