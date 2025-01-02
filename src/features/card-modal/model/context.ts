import { useCardModal } from '../hooks/use-card-modal';
import { createContext, useContext } from 'react';

export type CardModalContext = ReturnType<typeof useCardModal>;
export const cardModalContext = createContext<CardModalContext | null>(null);

export const useCardModalContext = () => {
  const context = useContext(cardModalContext);

  if (!context) throw new Error('no card modal context');

  return context;
};
