import { useColumnModal } from '../hooks/use-column-modal';
import { columnModalContext } from '../model/context';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export const ColumnModalContextProvider = (props: Props) => {
  const { children } = props;

  const values = useColumnModal();

  return (
    <columnModalContext.Provider value={values}>{children}</columnModalContext.Provider>
  );
};
