import { ChangeEvent, useState } from "react";

import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";

import { Card, Column } from "../domain.ts";

export const useColumnCardSearch = ({ boardCards }: { boardCards: Card[] }) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      boardCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return {
    getColumnCards,
    getColumnCardSearchInputProps: (column: Column) => ({
      value: columnSearchQueries[column.id] || "",
      onChange: (e: ChangeEvent<HTMLInputElement>) => {
        setColumnSearchQueries((prev) => ({
          ...prev,
          [column.id]: e.target.value,
        }));
      },
    }),
  };
};
