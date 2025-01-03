import { useEffect } from "react";
interface Column {
  id: string;
  title: string;
  order: number;
}

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

const API_BASE_URL = "http://localhost:3001";
export const useFetchData = (
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>,
  setCards: React.Dispatch<React.SetStateAction<Card[]>>,
) => {
  useEffect(() => {
    const fetchColumns = async () => {
      const response = await fetch(`${API_BASE_URL}/columns`);
      const data = await response.json();
      setColumns(data);
    };

    const fetchCards = async () => {
      const response = await fetch(`${API_BASE_URL}/cards`);
      const data = await response.json();
      setCards(data);
    };
    fetchColumns();
    fetchCards();
  }, []);
};
