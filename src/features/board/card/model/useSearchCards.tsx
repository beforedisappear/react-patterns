import { CardType, ColumnType } from "@/kernel/types";
import { useState } from "react";
import { sortByOrder } from "../lib/sortByOrder";
import { getFilterCards } from "../domain/getFilteredCards";
import { getFilteredCardInColumn } from "../domain/getFilteredColumn";


export const useSearchCards = (cards: CardType[], columns: ColumnType[]) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const filteredCards = getFilterCards(cards, searchQuery.toLowerCase())
  
  const sortedColumns = sortByOrder(columns);
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      getFilteredCardInColumn(getFilterCards(cards, searchQuery.toLowerCase()), columnId, columnSearch)
    );
  };

  return {
    setSearchQuery,
    setColumnSearchQueries,
    sortedColumns,
    getColumnCards,
    columnSearchQueries,
    searchQuery,
    sortByOrder,
    filteredCards,
  };
};
