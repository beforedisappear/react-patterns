import { Header } from "./header/Header";
import { Column } from "./column/components/Column";
import { CardUnassined } from "./card/components/CardUnassined";
import { DragHandle } from "@/modals/shared/Draghandle";
import { SearchColumn } from "./column/components/SearchColumn";
import { useDragColumn } from "./column/hooks/useDragColumn";
import { useDragCard } from "./card/hooks/useDragCard";
import { useColumnActions } from "./column/hooks/useColumnActions";
import { useCardActions } from "./card/hooks/useCardActions";
import { useSearchCards } from "./card/hooks/useSearchCards";
import { useCardEdit } from "./card/hooks/useCardEdit";
import { useColumnEdit } from "./column/hooks/useColumnEdit";
import { useShowUnassined } from "./card/hooks/useShowUnassigned";
import { useModalColumn } from "@/modals/modalColumn/hooks/useModalColumn";
import { ModalCard } from "@/modals/modalCard/components/ModalCard";
import { BoardLayout } from "./BoardLayout";
import ColumnList from "./column/components/ColumnList";
import { ModalColumn } from "@/modals";

function BoardView() {
  const { setIsColumnModalOpen } = useModalColumn();

  useColumnEdit();

  useCardEdit();

  const { updateCard, deleteCard, cards } = useCardActions();

  const { updateColumns, deleteColumn, columns } = useColumnActions();

  const {
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    dragOverColumnId,
    dragColumnEnd,
  } = useDragColumn(columns, updateColumns);

  const {
    dragOverCardId,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    dragCardEnd,
    draggedCard,
  } = useDragCard(cards, updateCard);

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

  return (
    <BoardLayout>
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
            dragCardEnd={dragCardEnd}
            dragColumnEnd={dragColumnEnd}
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
      <ModalColumn />
      <ModalCard />
    </BoardLayout>
  );
}

export default BoardView;
