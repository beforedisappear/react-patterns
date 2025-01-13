import { useEffect, useState } from "react";
import { API_BASE_URL, Card, Column } from "../App";


export  function useColumns({
    cards,
    setCards,
    setDraggedCard,
    setDragOverCardId
}: {
    cards: Card[];
    setCards: (value: Card[]) => void;
    setDraggedCard: (value: null) => void;
    setDragOverCardId: (value: string | null) => void
}) {
    const [columns, setColumns] = useState<Column[]>([]);
    const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
    const [editingColumn, setEditingColumn] = useState<Column | null>(null);
    const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
    const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
    const [columnTitle, setColumnTitle] = useState("");


    useEffect(() => {
        if (editingColumn) {
          setColumnTitle(editingColumn.title);
        } else {
          setColumnTitle("");
        }
      }, [editingColumn]);

      const fetchColumns = async () => {
        const response = await fetch(`${API_BASE_URL}/columns`);
        const data = await response.json();
        setColumns(data);
      };

      const createColumn = async (title: string) => {
        const newColumn = {
          id: crypto.randomUUID(),
          title,
          order: columns.length,
        };
    
        await fetch(`${API_BASE_URL}/columns`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newColumn),
        });
    
        setColumns([...columns, newColumn]);
      };

      const updateColumn = async (id: string, title: string, order: number) => {
        const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, order }),
        });
        const updatedColumn = await response.json();
        setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
      };

      const deleteColumn = async (id: string) => {
        await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
        setColumns(columns.filter((col) => col.id !== id));
        setCards(
          cards.map((card) =>
            card.columnId === id ? { ...card, columnId: null } : card,
          ),
        );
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
        setDraggedColumn(null);
        setDragOverColumnId(null);
    
        // Update all columns in the backend
        await Promise.all(
          updatedColumns.map((col) =>
            fetch(`${API_BASE_URL}/columns/${col.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ order: col.order }),
            }),
          ),
        );
      };

      const handleSubmitColumnModal = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingColumn) {
          updateColumn(
            editingColumn.id,
            columnTitle,
            editingColumn.order,
          );
        } else {
          createColumn(columnTitle);
        }
    
        setIsColumnModalOpen(false);
        setEditingColumn(null);
        setColumnTitle("");
      }

      const handleDragEnd = () => {
        setDraggedColumn(null);
        setDraggedCard(null);
        setDragOverColumnId(null);
        setDragOverCardId(null);
      };

  return {
    columns,
    isColumnModalOpen,
    editingColumn,
    draggedColumn,
    dragOverColumnId,
    columnTitle,

    setColumns,
    setIsColumnModalOpen,
    setEditingColumn,
    setDraggedColumn,
    setDragOverColumnId,
    setColumnTitle,

    fetchColumns,
    createColumn,
    updateColumn,
    deleteColumn,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    handleSubmitColumnModal,
    handleDragEnd,
  }
}
