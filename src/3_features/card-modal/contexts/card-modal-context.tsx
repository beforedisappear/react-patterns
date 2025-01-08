import { useCardModal } from '../hooks/use-card-modal';
import { createContext, ReactNode, useContext } from 'react';

export type CardModalContext = ReturnType<typeof useCardModal>;
export const cardModalContext = createContext<CardModalContext | null>(null);

export const useCardModalContext = () => {
  const context = useContext(cardModalContext);

  if (!context) throw new Error('no card modal context');

  return context;
};

type Props = {
  children: ReactNode;
};

export const CardModalContextProvider = (props: Props) => {
  const { children } = props;

  const value = useCardModal();

  return <cardModalContext.Provider value={value}>{children}</cardModalContext.Provider>;
};
