import { useEffect } from "react";
import { getApiCards, getApiColumns } from "@/kernel/api";
import { Column, Card } from "../domain.ts";

export const useInitStore = ({
  setColumns,
  setCards,
}: {
  setColumns: (columns: Column[]) => void;
  setCards: (cards: Card[]) => void;
}) => {
  const fetchColumns = async () => {
    setColumns(await getApiColumns());
  };

  const fetchCards = async () => {
    setCards(await getApiCards());
  };

  useEffect(() => {
    fetchColumns();
    fetchCards();
  }, []);
};
