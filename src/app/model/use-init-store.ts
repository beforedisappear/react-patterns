import { useEffect } from "react";
import { Store } from "../../shared/store";
import { getApiCards, getApiColumns } from "../../entities/board";

export const useInitStore = ({ setColumns, setCards }: Store) => {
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
