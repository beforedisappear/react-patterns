import { BoardWidget } from '@/widgets/board';

import { CardModalContextProvider } from '@/features/card-modal';

function App() {
  return (
    <CardModalContextProvider>
      <BoardWidget />
    </CardModalContextProvider>
  );
}

export default App;
