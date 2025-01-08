import { useColumnModal } from '../hooks/use-column-modal';
import { createContext, ReactNode, useContext } from 'react';

export type ColumnModalContext = ReturnType<typeof useColumnModal>;
export const columnModalContext = createContext<ColumnModalContext | null>(null);

export const useColumnModalContext = () => {
  const context = useContext(columnModalContext);

  if (!context) throw new Error('no columnd model context');

  return context;
};

type Props = {
  children: ReactNode;
};

export const ColumnModalContextProvider = (props: Props) => {
  const { children } = props;

  const values = useColumnModal();

  return <columnModalContext.Provider value={values}>{children}</columnModalContext.Provider>;
};
