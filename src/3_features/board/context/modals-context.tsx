import { TCard, TColumn } from '@/services/board';

import { createContext, ReactNode, useContext } from 'react';

export type BoardModalsContext = {
  openEditColumnModal: (column: TColumn) => void;
  openCreateColumnModal: () => void;
  openCreateCardModal: (colId: string) => void;
  openEditCardModal: (card: TCard) => void;
};

export const boardModalsContext = createContext<BoardModalsContext | null>(null);

export const useBoardModalsContext = () => {
  const context = useContext(boardModalsContext);

  if (!context) throw new Error('no modals context for board widget');

  return context;
};

type Props = {
  value: BoardModalsContext;
  children: ReactNode;
};

export const BoardModalsProvider = (props: Props) => {
  const { value, children } = props;
  return <boardModalsContext.Provider value={value}>{children}</boardModalsContext.Provider>;
};
