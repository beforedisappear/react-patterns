import { PropsWithChildren } from 'react';
import { useColumnModal } from '../hooks/use-column-modal';
import { ColumnModalContext } from './use-column-modal-context';

export const ColumnModalProvider = ({ children }: PropsWithChildren) => {
  const value = useColumnModal();
  return <ColumnModalContext.Provider value={value}>{children}</ColumnModalContext.Provider>;
};
