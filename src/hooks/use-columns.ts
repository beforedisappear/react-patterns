import { useEffect, useState } from "react";

export interface Column {
  id: string;
  title: string;
  order: number;
}

const COLUMNS_URL = "http://localhost:3001/columns";

export function useColumns({
  moveCardsToUnassignedColumn,
}: {
  moveCardsToUnassignedColumn: (columnId: string) => Promise<void>;
}) {
  const [columns, setColumns] = useState<Column[]>([]);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  useEffect(() => {
    fetchColumns();
  }, []);

  const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
    return [...items].sort((a, b) => a.order - b.order);
  };

  const fetchColumns = async () => {
    const response = await fetch(COLUMNS_URL);
    const data = (await response.json()) as Column[];
    const sortedColumns = sortByOrder(data);
    setColumns(sortedColumns);
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    try {
      const response = await fetch(COLUMNS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newColumn),
      });
      if (response.ok) {
        await fetchColumns();
      }
    } catch (error) {
      console.error('Error "createColumn', error);
    }
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    try {
      const response = await fetch(`${COLUMNS_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, order }),
      });
      if (response.ok) {
        await fetchColumns();
      }
    } catch (error) {
      console.error('Error "updateColumn', error);
    }
  };

  const deleteColumn = async (id: string) => {
    try {
      const response = await fetch(`${COLUMNS_URL}/${id}`, {
        method: "DELETE",
      });
      await moveCardsToUnassignedColumn(id);

      if (response.ok) {
        await fetchColumns();
      }
    } catch (error) {
      console.error('Error "deleteColumn', error);
    }
  };

  async function moveColumns(sourceColumnId: string, targetColumnId: string) {
    const sourceIndex = columns.findIndex((col) => col.id === sourceColumnId);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));
    try {
      await Promise.all(
        updatedColumns.map((col) =>
          fetch(`${COLUMNS_URL}/${col.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order: col.order }),
          }),
        ),
      );
      await fetchColumns();
    } catch (error) {
      console.error('Error "moveColumns', error);
    }
  }

  return {
    columns,
    editingColumn,
    activeColumnId,
    createColumn,
    updateColumn,
    deleteColumn,
    moveColumns,
    selectEditingColumn: (column: Column | null) => setEditingColumn(column),
    selectActiveColumnId: (columnId: string | null) =>
      setActiveColumnId(columnId),
  };
}
