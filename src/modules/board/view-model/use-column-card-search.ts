import { ChangeEvent, useMemo, useState } from "react";

import {
  getCardFilterBySearchQuery,
  getColumnCards,
} from "../../../entities/board";

import { Card } from "../domain.ts";

export const useColumnCardSearch = ({
  boardCards,
  columnId,
}: {
  boardCards: Card[];
  columnId: string;
}) => {
  const [columnSearchQuery, setColumnSearchQuery] = useState("");

  const columnCards = useMemo(
    () => getColumnCards(columnId, boardCards),
    [boardCards, columnId],
  );

  const filteredColumnCards = columnCards.filter(
    getCardFilterBySearchQuery(columnSearchQuery),
  );

  return {
    columnCards: filteredColumnCards,
    columnCardSearchInputProps: {
      value: columnSearchQuery,
      onChange: (e: ChangeEvent<HTMLInputElement>) =>
        setColumnSearchQuery(e.target.value),
    },
  };
};
