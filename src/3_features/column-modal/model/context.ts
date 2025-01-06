import { useColumnModal } from '../hooks/use-column-modal';
import { createContext, useContext } from 'react';

export type ColumnModalContext = ReturnType<typeof useColumnModal>;
export const columnModalContext = createContext<ColumnModalContext | null>(null);

export const useColumnModalContext = () => {
  const context = useContext(columnModalContext);

  if (!context) throw new Error('no columnd model context');

  return context;
};
