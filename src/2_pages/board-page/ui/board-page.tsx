import { BoardMediator } from '@/features/board';
import { AddCardModal, EditCardModal } from '@/features/card-modal';
import {
  AddColumnModal,
  EditColumnModal,
} from '@/features/column-modal';

import { Providers } from './providers';

export const BoardPage = () => {
  return (
    <Providers>
      <BoardMediator />
      <EditColumnModal />
      <AddColumnModal />
      <EditCardModal />
      <AddCardModal />
    </Providers>
  );
};
