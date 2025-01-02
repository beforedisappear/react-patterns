import { useCardModal } from '../hooks/use-card-modal';
import { cardModalContext } from '../model/context';
import { ReactNode } from 'react';
type Props = {
  children: ReactNode;
};

export const CardModalContextProvider = (props: Props) => {
  const { children } = props;

  const value = useCardModal();

  return (
    <cardModalContext.Provider value={value}>
      {children}
    </cardModalContext.Provider>
  );
};
