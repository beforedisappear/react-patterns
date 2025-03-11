import { Card } from "@/modules/card";
import { useEffect, useState } from "react";
import { Column } from "@/interfaces/Column";
import { useColumnsApi } from "../provider/ColumnsApiContext";

export function useColumns({
  cards,
  setCards,
}: {
  cards: Card[];
  setCards: React.Dispatch<React.SetStateAction<Card[]>>;
}) {
  const [columns, setColumns] = useState<Column[]>([]);
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem("showUnassigned");
    return saved ? JSON.parse(saved) : false;
  });
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState("");
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const api = useColumnsApi();

  const handleFetchColumns = async () => {
    const data = await api.fetchColumns();
    setColumns(data);
  };

  const handleCreateColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await api.createColumn(newColumn);

    setColumns([...columns, newColumn]);
  };

  const handleDeleteColumn = async (id: string) => {
    await api.deleteColumn(id);

    setColumns(columns.filter((col) => col.id !== id));
    setCards(
      cards.map((card) =>
        card.columnId === id ? { ...card, columnId: null } : card,
      ),
    );
  };

  const handleUpdateColumn = async (
    id: string,
    title: string,
    order: number,
  ) => {
    const updatedColumn = await api.updateColumn(id, title, order);
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  useEffect(() => {
    handleFetchColumns();
  }, []);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  return {
    columns,
    setColumns,
    showUnassigned,
    setShowUnassigned,
    createColumn: handleCreateColumn,
    updateColumn: handleUpdateColumn,
    setEditingColumn,
    editingColumn,
    columnTitle,
    setColumnTitle,
    activeColumnId,
    setActiveColumnId,
    deleteColumn: handleDeleteColumn,
  };
}
