import { useDnd } from "../hooks/use-dnd";
import { ColumnHeader } from "./column-header";
import { ColumnActionsHeader } from "./column-actions-header";
import { ColumnSearch } from "./column-search";
import { CardBody } from "./card-body";
import { CardActions } from "./card-actions";
import { ColumnActionsFooter } from "./column-actions-footer";
import { ColumnItem } from "./column-item";
import { ColumnsList } from "./columns-list";
import { CardItem } from "./card-item";
import { ColumnContentLayout } from "./column-content-layout";
import { ColumnItemUnassigned } from "./column-item-unassigned";
import { useCards } from "../hooks/use-cards";
import { useColumns } from "../hooks/use-columns";
import { useSearchColumn } from "../hooks/use-search-column";
import { useUnassignedStorageContext } from "./unassigned-storage-context";
import { useSearchBoardContext } from "./search-board-context";
import { useSort } from "../hooks/use-sort";
import { useFilter } from "../hooks/use-filter";
// import { useGlobalModalContext } from "@/interfaces/global-modal.context";
import { globalEventEmitter } from "@/interfaces/event-emitter";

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

  // const { openAddCardModal, openEditCardModal, openEditColumnModal } =
  //   useGlobalModalContext();

  const openAddCardModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    "openAddCardModal",
  );
  const openEditCardModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    "openEditCardModal",
  );
  const openEditColumnModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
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
