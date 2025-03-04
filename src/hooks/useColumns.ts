import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/api';

export function useColumns() {
  const [columns, setColumns] = useState<Column[]>([]);

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  useEffect(() => {
    fetchColumns();
    // fetchCards();
  }, []);

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newColumn),
    });

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await response.json();
    setColumns(columns.map(col => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string, updateCards: VoidFunction) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: 'DELETE' });
    setColumns(columns.filter(col => col.id !== id));
    updateCards();
    // setCards(cards.map(card => (card.columnId === id ? { ...card, columnId: null } : card)));
  };

  return {
    columns,
    setColumns,
    createColumn,
    updateColumn,
    deleteColumn,
  };
}
