import { BoardWidget } from '@/widgets/board';

import { Providers } from './providers';

export const BoardPage = () => {
  return (
    <Providers>
      <BoardWidget />
    </Providers>
  );
};
