import { BoardModalsProvider } from '@/features/board';
import { CardModalContextProvider, useCardModalOpen } from '@/features/card-modal';
import { ColumnModalContextProvider, useColumnModalOpen } from '@/features/column-modal';

import { ReactNode, useMemo } from 'react';

type Props = {
  children: ReactNode;
};

const InjectDependencies = ({ children }: { children: ReactNode }) => {
  const { openCreateCardModal, openEditCardModal } = useCardModalOpen();
  const { openCreateColumnModal, openEditColumnModal } = useColumnModalOpen();

  const values = useMemo(
    () => ({
      openCreateCardModal,
      openEditCardModal,
      openCreateColumnModal,
      openEditColumnModal,
    }),
    []
  );

  return <BoardModalsProvider value={values}>{children}</BoardModalsProvider>;
};

export const Providers = (props: Props) => {
  const { children } = props;
  return (
    <CardModalContextProvider>
      <ColumnModalContextProvider>
        <InjectDependencies>{children}</InjectDependencies>
      </ColumnModalContextProvider>
    </CardModalContextProvider>
  );
};
