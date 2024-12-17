import { useEffect, useState } from "react";
import { sortByOrder } from "../lib/sort-by-order.ts";
import { Card, Column } from "../domain.ts";

type GodHookProps = {
  cards: Card[];
  columns: Column[];
};

export const useGodHook = ({ columns, cards }: GodHookProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("showUnassigned", JSON.stringify(showUnassigned));
  }, [showUnassigned]);

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return {
    setShowUnassigned,
    showUnassigned,
    searchQuery,
    setSearchQuery,
    sortedColumns,
    columnSearchQueries,
    setColumnSearchQueries,
    getColumnCards,
    filteredCards,
    columns,
  };
};
