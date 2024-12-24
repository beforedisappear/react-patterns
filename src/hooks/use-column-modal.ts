import { useState } from 'react';
import { Column } from '../App';

export function useColumnModal() {
  const [isCreate, setIsCreate] = useState<boolean>(false);
  const [editedColumn, setEdititedColumn] = useState<Column | null>(null);

  const createClick = () => {
    setIsCreate(true);
  };

  const closeClick = () => {
    setIsCreate(false);
    setEdititedColumn(null);
  };

  const editClick = (column: Column) => {
    setIsCreate(false);
    setEdititedColumn(column);
  };

  const isOpen = isCreate || !!editedColumn;

  return {
    isOpenColumnModal: isOpen,
    createColumnModal: createClick,
    closeColumnModal: closeClick,
    editColumnModal: editClick,
    editedColumn,
  };
}
