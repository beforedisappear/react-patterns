import { useDnd } from "../hooks/use-dnd";
import { ColumnHeader } from "../components/column-header";
import { ColumnActionsHeader } from "../components/column-actions-header";
import { ColumnSearch } from "../components/column-search";
import { CardBody } from "../components/card-body";
import { CardActions } from "../components/card-actions";
import { ColumnActionsFooter } from "../components/column-actions-footer";
import { ColumnItem } from "../components/column-item";
import { ColumnsList } from "../components/columns-list";
import { CardItem } from "../components/card-item";
import { ColumnContentLayout } from "../components/column-content-layout";
import { ColumnItemUnassigned } from "../components/column-item-unassigned";
import { useCards } from "../hooks/use-cards";
import { useColumns } from "../hooks/use-columns";
import { useSearchColumn } from "../hooks/use-search-column";
import { useUnassignedStorageContext } from "../components/unassigned-storage-context";
import { useSearchBoardContext } from "../components/search-board-context";
import { useSort } from "../hooks/use-sort";
import { useFilter } from "../hooks/use-filter";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function Board() {
  const { columnSearchQueries, setColumnSearchQueries } = useSearchColumn();
  const { searchQuery } = useSearchBoardContext();

  const { cards, deleteCard, moveCardsToUnassignedColumn, moveCards } =
    useCards();

  const { columns, deleteColumn, moveColumns } = useColumns({
    moveCardsToUnassignedColumn,
  });

  const { filteredCards } = useFilter({
    cards,
    searchQuery,
    columnSearchQueries,
  });

  const { getSortedCardsInColumn, sortedColumns, sortedUnassignedCards } =
    useSort({
      cards: filteredCards,
      columns,
    });

  const {
    dndColumnStart,
    dndColumnOver,
    dndColumnDrop,
    draggedColumn,
    dragOverColumnId,
    dndCardStart,
    dndCardOver,
    dndCardDrop,
    draggedCard,
    dragOverCardId,
    resetDnd,
  } = useDnd({ moveColumns, moveCards });

  const openAddCardModal = globalEventEmitter.bindEmit("openAddCardModal");
  const openEditCardModal = globalEventEmitter.bindEmit("openEditCardModal");
  const openEditColumnModal = globalEventEmitter.bindEmit(
    "openEditColumnModal",
  );

  const { showUnassigned } = useUnassignedStorageContext();

  return (
    <>
      <ColumnsList>
        {sortedColumns.map((column) => (
          <ColumnItem
            key={column.id}
            isDragOver={
              !!draggedColumn &&
              draggedColumn.id !== column.id &&
              dragOverColumnId === column.id
            }
            onDragStart={() => dndColumnStart(column)}
            onDragOver={() => dndColumnOver(column.id)}
            onDrop={() => dndColumnDrop(column.id)}
            onDragEnd={resetDnd}
          >
            <ColumnHeader
              title={column.title}
              actions={
                <ColumnActionsHeader
                  onEdit={() => {
                    openEditColumnModal(column);
                  }}
                  onDelete={() => {
                    deleteColumn(column.id);
                  }}
                />
              }
            />

            <ColumnSearch
              value={columnSearchQueries[column.id] || ""}
              onSearch={(query) =>
                setColumnSearchQueries((prev) => ({
                  ...prev,
                  [column.id]: query,
                }))
              }
            />
            <ColumnContentLayout
              isEmptyDropContent={
                !!draggedCard && getSortedCardsInColumn(column.id).length === 0
              }
              onDragOver={() => dndCardOver(null)}
              onDrop={() => dndCardDrop(null, column.id)}
            >
              {getSortedCardsInColumn(column.id).map((card) => (
                <CardItem
                  key={card.id}
                  isDraggedCard={draggedCard?.id === card.id}
                  isDragOverCard={dragOverCardId === card.id}
                  onDragStart={() => dndCardStart(card)}
                  onDragOver={() => dndCardOver(card.id)}
                  onDrop={() => dndCardDrop(card.id, column.id)}
                  onDragEnd={resetDnd}
                >
                  <CardBody
                    title={card.title}
                    description={card.description}
                    actions={
                      <CardActions
                        onEdit={() => openEditCardModal(card)}
                        onDelete={() => deleteCard(card.id)}
                      />
                    }
                  />
                </CardItem>
              ))}
              <ColumnActionsFooter
                onAddCard={() => {
                  openAddCardModal(column.id);
                }}
              />
            </ColumnContentLayout>
          </ColumnItem>
        ))}

        {showUnassigned && (
          <ColumnItemUnassigned>
            {sortedUnassignedCards.map((card) => (
              <CardItem key={card.id} onDragStart={() => dndCardStart(card)}>
                <CardBody
                  title={card.title}
                  description={card.description}
                  actions={
                    <CardActions
                      onEdit={() => {
                        openEditCardModal(card);
                      }}
                      onDelete={() => deleteCard(card.id)}
                    />
                  }
                />
              </CardItem>
            ))}
          </ColumnItemUnassigned>
        )}
      </ColumnsList>
      {/* <AddColumnModal createColumn={createColumn} />
      <AddCardModal createCard={createCard} />
      <EditColumnModal updateColumn={updateColumn} />
      <EditCardModal updateCard={updateCard} columns={columns} /> */}
    </>
  );
}
