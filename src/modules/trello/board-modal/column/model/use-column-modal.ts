import { useState } from "react";
import { Column } from "../../../../../services/board/domain";

export const useColumnModal = () => {
  const [isCreate, setIsCreate] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null);

  const onAddColumnClick = () => {
    setIsCreate(true);
  };

  const onEditColumnClick = (column: Column) => {
    setSelectedColumn(column);
    setIsCreate(false);
  };

  const onClose = () => {
    setSelectedColumn(null);
    setIsCreate(false);
  };

  const isOpen = isCreate || !!selectedColumn;

  return {
    isOpen,
    onAddColumnClick,
    onEditColumnClick,
    activeColumn: selectedColumn,
    onClose,
  };
};
