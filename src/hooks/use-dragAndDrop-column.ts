import { useState } from "react";
import { Column } from "../App";
import { API_BASE_URL } from "../shared/api";

export const useDragAndDropColumn = (
    columns: Column[],
    setColumns: React.Dispatch<React.SetStateAction<Column[]>>
) => {
      const [draggedColumn, setDraggedColumn] = useState<Column | null>(null);
      const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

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

      const handleDragEndColumn = () => {
        setDraggedColumn(null);
        setDragOverColumnId(null);
      };

    return {
        handleColumnDragStart,
        handleColumnDragOver,
        handleColumnDrop,
        handleDragEndColumn,
        dragOverColumnId
    }
}