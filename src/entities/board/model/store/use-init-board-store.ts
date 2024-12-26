import { useEffect } from "react";
import { getApiCards, getApiColumns } from "@/kernel/api";
import { useBoardStore } from "./board-store.ts";

export const useInitBoardStore = () => {
  const setCards = useBoardStore(({ setCards }) => setCards);
  const setColumns = useBoardStore(({ setColumns }) => setColumns);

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
