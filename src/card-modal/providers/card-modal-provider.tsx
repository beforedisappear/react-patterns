import { PropsWithChildren } from 'react';
import { useCardModal } from '../hooks/use-card-modal';
import { CardModalContext } from './use-card-modal-context';

export const CardModalProvider = ({ children }: PropsWithChildren) => {
  const value = useCardModal();
  return <CardModalContext.Provider value={value}>{children}</CardModalContext.Provider>;
};
