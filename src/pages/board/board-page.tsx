import {
  CreateCard,
  DeleteCard,
  EditCard,
  useDragCard,
  useLoadCard,
  useUnassigned,
} from "../../features/card";
import {
  CreateColumn,
  DeleteColumn,
  EditColumn,
  useDragColumn,
  useLoadColumns,
  useSearchColumns,
} from "../../features/column";
import { sortByOrder } from "../../shared/lib/sort-by-order.ts";
import { ColumnItem } from "../../services/column";
import {
  CardItem,
  CardList,
  getCardOrderByColumnId,
  getColumnCards,
} from "../../services/card";
import { Layout } from "./layout.tsx";
import { Condition } from "../../shared/ui/condition.tsx";

export const BoardPage = () => {
  const { cards, refetchCards } = useLoadCard();
  const { draggedCard, dragOverCardId, dragCardHandlers } = useDragCard(
    cards,
    refetchCards,
  );

  const { columns, refetchColumns } = useLoadColumns();
  const { dragOverColumnId, dragColumnHandlers } = useDragColumn(
    columns,
    refetchColumns,
  );

  const { filteredCards, searchField } = useSearchColumns(cards);
  const { unassignedCards, toggleUnassignedButton, showUnassigned } =
    useUnassigned(filteredCards, columns);

  const sortedColumns = sortByOrder(columns);

  const handleDragEnd = () => {
    dragCardHandlers.handleCardDragEnd();
    dragColumnHandlers.handleDragEnd();
  };

  return (
    <Layout
      createColumn={
        <CreateColumn order={cards.length} onSuccess={refetchColumns} />
      }
      toggleAssigned={toggleUnassignedButton}
      searchField={searchField}
    >
      {sortedColumns.map((column) => (
        <ColumnItem
          key={column.id}
          column={column}
          renderCards={(column, searchQuery) => {
            const columnCards = getColumnCards(
              column?.id!,
              filteredCards,
              searchQuery,
            );

            return (
              <CardList
                isEmpty={columnCards.length === 0}
                isDraggingCard={!!draggedCard}
                onDragOver={(e) =>
                  dragCardHandlers.handleCardDragOver(e, column?.id!)
                }
                onDrop={(e) => dragCardHandlers.handleCardDrop(e, column?.id!)}
              >
                {columnCards.map((card) => (
                  <CardItem
                    key={card.id}
                    card={card}
                    dragOptions={{
                      isDraggable: true,
                      isDragging: draggedCard?.id === card.id,
                      isUnderDrag: dragOverCardId === card.id,
                      onDragStart: (e) =>
                        dragCardHandlers.handleCardDragStart(e, card),
                      onDragOver: (e) =>
                        dragCardHandlers.handleCardDragOver(e, card.id),
                      onDrop: (e) =>
                        dragCardHandlers.handleCardDrop(
                          e,
                          column?.id!,
                          card.id,
                        ),
                      onDragEnd: handleDragEnd,
                    }}
                    renderActions={(card) => (
                      <>
                        <EditCard card={card} />
                        <DeleteCard id={card.id} onSuccess={refetchCards} />
                      </>
                    )}
                  />
                ))}
                <CreateCard
                  columnId={column?.id!}
                  order={getCardOrderByColumnId(cards, column?.id!)}
                  onSuccess={refetchCards}
                />
              </CardList>
            );
          }}
          renderActions={(column) => (
            <>
              <EditColumn column={column!} />
              <DeleteColumn
                id={column!.id}
                onSuccess={() => {
                  refetchColumns();
                  refetchCards();
                }}
              />
            </>
          )}
          dragOptions={{
            isDraggable: true,
            isUnderDrag: dragOverColumnId === column.id,
            onDragStart: (e) =>
              dragColumnHandlers.handleColumnDragStart(e, column),
            onDragOver: (e) =>
              dragColumnHandlers.handleColumnDragOver(e, column.id),
            onDrop: (e) => dragColumnHandlers.handleColumnDrop(e, column.id),
            onDragEnd: handleDragEnd,
          }}
        />
      ))}
      <Condition match={showUnassigned}>
        <ColumnItem
          title={"Unassigned Cards"}
          column={null}
          searchField={() => <></>}
          renderCards={() => (
            <CardList>
              {unassignedCards.map((card) => (
                <CardItem
                  key={card.id}
                  card={card}
                  renderActions={(card) => (
                    <>
                      <EditCard card={card} />
                      <DeleteCard id={card.id} onSuccess={refetchCards} />
                    </>
                  )}
                />
              ))}
            </CardList>
          )}
        />
      </Condition>
    </Layout>
  );
};
