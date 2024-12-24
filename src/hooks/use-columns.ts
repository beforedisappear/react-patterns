import { useEffect, useState } from 'react';
import { API_BASE_URL, Column } from '../App';

export function useColumns({
  onSuccessDelete,
}: {
  onSuccessDelete?: () => void;
}) {
  const [columns, setColumns] = useState<Column[]>([]);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const fetchColumns = async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    setColumns(data);
  };

  const createColumn = async (title: string) => {
    const response = await fetch(`${API_BASE_URL}/columns`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        title,
        order: columns.length,
      }),
    });

    if (response.ok) {
      fetchColumns();
    }
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, order }),
    });

    if (response.ok) {
      fetchColumns();
    }
  };

  const deleteColumn = async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      fetchColumns();
      onSuccessDelete?.();
    }
  };

  useEffect(() => {
    fetchColumns();
  }, []);

  return {
    deleteColumn,
    createColumn,
    updateColumn,
    columns: {
      columns,
      setColumns,
      activeColumnId,
      setActiveColumnId,
    },
  };
}
