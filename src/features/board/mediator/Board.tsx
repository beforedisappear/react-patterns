import { Header } from "../header/Header";
import { Column } from "../column/ui/Column";
import { CardUnassined } from "../card/ui/CardUnassined";
import { SearchColumn } from "../column/ui/SearchColumn";
import { useDragColumn } from "../column/model/useDragColumn";
import { useDragCard } from "../card/model/useDragCard";
import { useSearchCards } from "../card/model/useSearchCards";
import { useCardEdit } from "../card/model/useCardEdit";
import { useColumnEdit } from "../column/model/useColumnEdit";
import { useShowUnassined } from "../card/model/useShowUnassigned";
import ColumnList from "../column/ui/ColumnList";
import { CardList } from "../card/ui/CardList";
import { Card } from "../card/ui/Card";
import { DragHandle } from "@/shared/ui/Draghandle";
import { useCardActions } from "@/services/hooks/useCardActions";
import { useColumnActions } from "@/services/hooks/useColumnActions";
import { CardType, ColumnType } from "@/kernel/types";


type Props = {
  updateActiveColumnId: (value: string | null) => void;
  toggleCardModal: (value: boolean) => void;
  updateEditingCard: (value: CardType | null) => void;
  toggleColumnModal: (value: boolean) => void;
  updateEditingColumn: (value: ColumnType | null) => void;
};

export const Board = ({
  updateActiveColumnId,
  toggleCardModal,
  updateEditingCard,
  toggleColumnModal,
  updateEditingColumn,
}: Props) => {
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
    <>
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
    </>
  );
};
