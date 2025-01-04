import { BoardModalsProvider, BoardWidget } from '@/widgets/board';

import { CardModalContextProvider, useCardModalOpen } from '@/features/card-modal';
import { ColumnModalContextProvider, useColumnModalOpen } from '@/features/column-modal';

import { useMemo } from 'react';

function AppContent() {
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

  return (
    <BoardModalsProvider value={values}>
      <BoardWidget />
    </BoardModalsProvider>
  );
}

function App() {
  return (
    <CardModalContextProvider>
      <ColumnModalContextProvider>
        <AppContent />
      </ColumnModalContextProvider>
    </CardModalContextProvider>
  );
}

export default App;
