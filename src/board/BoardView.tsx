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
import { CardList } from "./card/components/CardList";
import { Card } from "./card/components/Card";
import { useModalCard } from "@/modals/modalCard/hooks/useModalCard";

function BoardView() {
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
  const { updateActiveColumnId, toggleCardModal, updateEditingCard } =
    useModalCard();
  const { toggleColumnModal, updateEditingColumn } = useModalColumn();
  return (
    <BoardLayout>
      <Header
        toggleColumnModal={toggleColumnModal}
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
            onColumnDragStart={handleColumnDragStart}
            onColumnDragOver={handleColumnDragOver}
            onColumnDrop={handleColumnDrop}
            dragColumnEnd={dragColumnEnd}
            dragOverColumnId={dragOverColumnId}
            toggleColumnModal={toggleColumnModal}
            deleteColumn={deleteColumn}
            updateEditingColumn={updateEditingColumn}
            cursor={<DragHandle />}
            renderSearch={(columnId) => (
              <SearchColumn
                columnSearchQueries={columnSearchQueries}
                setColumnSearchQueries={setColumnSearchQueries}
                columnId={columnId}
              />
            )}
          >
            <CardList
              columnId={column.id}
              draggedCard={draggedCard}
              getColumnCards={getColumnCards}
              onCardDragOver={handleCardDragOver}
              onCardDrop={handleCardDrop}
              toggleCardModal={toggleCardModal}
              updateActiveColumnId={updateActiveColumnId}
              renderCard={(card) => (
                <Card
                  card={card}
                  columnId={column.id}
                  draggedCard={draggedCard}
                  onCardDragOver={handleCardDragOver}
                  onCardDrop={handleCardDrop}
                  onCardDragStart={handleCardDragStart}
                  onDragEnd={dragCardEnd}
                  updateEditingCard={updateEditingCard}
                  toggleCardModal={toggleCardModal}
                  dragOverCardId={dragOverCardId}
                  deleteCard={deleteCard}
                  cursor={<DragHandle />}
                />
              )}
            />
          </Column>
        ))}
        {showUnassigned && (
          <CardUnassined
            sortByOrder={sortByOrder}
            filteredCards={filteredCards}
            columns={columns}
            onCardDragStart={handleCardDragStart}
            deleteCard={deleteCard}
            updateEditingCard={updateEditingCard}
            toggleCardModal={toggleCardModal}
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
