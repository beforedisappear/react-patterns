import { useEffect, useState } from "react";
import { TodoApi } from "../../../shared/api/todo-api.ts";

export interface Column {
  id: string;
  title: string;
  order: number;
}

export function useColumn() {
  const [columns, setColumns] = useState<Column[]>([]);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState("");
  const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const fetchColumns = async () => {
    const data = await TodoApi.fetchColumns();
    setColumns(data);
  };

  const handleEditColumn = (start: boolean, column?: Column) => {
    if (start) {
      setIsColumnModalOpen(true);
      setEditingColumn(column!);
    } else {
      setIsColumnModalOpen(false);
      setEditingColumn(null);
    }
  };

  const handleColumnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColumn) {
      await updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      await createColumn(columnTitle);
    }

    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };

  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    await TodoApi.createColumn(newColumn);
    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await TodoApi.updateColumn(id, { title, order });
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  const deleteColumn = async (id: string) => {
    const res = await TodoApi.deleteColumn(id);
    setColumns(columns.filter((col) => col.id !== id));
    return res;
  };

  const handleColumnDragStart = (e: React.DragEvent, column: Column) => {
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedColumn && draggedColumn.id !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleColumnDrop = async (
    e: React.DragEvent,
    targetColumnId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null);
      setDragOverColumnId(null);
      return;
    }

    const sourceIndex = columns.findIndex((col) => col.id === draggedColumn.id);
    const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

    const newColumns = [...columns];
    const [movedColumn] = newColumns.splice(sourceIndex, 1);
    newColumns.splice(targetIndex, 0, movedColumn);

    // Update orders
    const updatedColumns = newColumns.map((col, index) => ({
      ...col,
      order: index,
    }));

    setColumns(updatedColumns);
    await Promise.all(
      updatedColumns.map((col) =>
        TodoApi.updateColumn(col.id, { order: col.order }),
      ),
    );
    setDraggedColumn(null);
    setDragOverColumnId(null);
  };

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  return {
    handleColumnSubmit,
    handleEditColumn,
    deleteColumn,
    fetchColumns,
    columns,
    setColumns,
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    columnTitle,
    setColumnTitle,
    columnSearchQueries,
    setColumnSearchQueries,
    //drag
    handleColumnDragOver,
    handleColumnDrop,
    handleColumnDragStart,
    dragOverColumnId,
    setDraggedColumn,
    setDragOverColumnId,
  };
}
