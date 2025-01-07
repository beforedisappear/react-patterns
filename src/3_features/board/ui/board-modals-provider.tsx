import { BoardModalsContext } from '../context/modals-context';
import { boardModalsContext } from '../context/modals-context';
import { ReactNode } from 'react';

type Props = {
  value: BoardModalsContext;
  children: ReactNode;
};

export const BoardModalsProvider = (props: Props) => {
  const { value, children } = props;
  return (
    <boardModalsContext.Provider value={value}>
      {children}
    </boardModalsContext.Provider>
  );
};
