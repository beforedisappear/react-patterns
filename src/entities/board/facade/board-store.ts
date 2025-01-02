import { useEffect } from "react";
import { getApiCards, getApiColumns } from "@/kernel/api";
import { useBoardStore } from "../model/board-store";

export const useBoardStoreColumns = () =>
  useBoardStore(({ columns }) => columns);

export const useSetBoardColumns = () =>
  useBoardStore(({ setColumns }) => setColumns);

export const useBoardStoreCards = () => useBoardStore(({ cards }) => cards);

export const useSetBoardCards = () => useBoardStore(({ setCards }) => setCards);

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
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, []);
};
