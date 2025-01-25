import { Column } from "../../model/use-column.ts";
import * as React from "react";
import { useMemo, useState } from "react";
import { sortByOrder } from "../../../../shared/lib/data.ts";
import { Card } from "../../../../shared/api/todo-api.ts";
import { ColumnSearch } from "./column-search.tsx";

type Props = {
  column: Column;
  filteredCards: Card[];
  header: React.ReactNode;
  renderCard: (card: Card) => React.ReactNode;
  actions: React.ReactNode;
  dragOverColumnId: string | null;
  draggedCard: Card | null;
  getDragProps: (column: Column) => React.HTMLAttributes<HTMLDivElement>;
};
export const BoardColumn = ({
  header,
  column,
  filteredCards,
  renderCard,
  actions,
  dragOverColumnId,
  draggedCard,
  getDragProps,
}: Props) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<Record<string, string>>({});

  const getColumnCards = useMemo(() => {
    const columnSearch = columnSearchQueries[column.id]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === column.id &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  }, [column, columnSearchQueries, filteredCards]);

  const getColumnContentStyle = () => {
    return `space-y-2 min-h-[50px] ${
      draggedCard && getColumnCards.length === 0
        ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
        : ""
    }`;
  };

  const getColumnStyle = () => {
    return `bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
      dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
    }`;
  };

  return (
    <div draggable {...getDragProps(column)} className={getColumnStyle()}>
      {header}
      <ColumnSearch
        value={columnSearchQueries}
        columnId={column.id}
        setValue={setColumnSearchQueries}
      />
      <div className={getColumnContentStyle()}>
        {getColumnCards.map((card) => renderCard(card))}
        {actions}
      </div>
    </div>
  );
};
