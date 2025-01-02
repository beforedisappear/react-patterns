import { BoardWidget } from '@/widgets/board';

import { CardModalContextProvider } from '@/features/card-modal';
import { ColumnModalContextProvider } from '@/features/column-modal';

function App() {
  return (
    <CardModalContextProvider>
      <ColumnModalContextProvider>
        <BoardWidget />
      </ColumnModalContextProvider>
    </CardModalContextProvider>
  );
}

export default App;
