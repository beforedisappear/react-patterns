import { BoardFacade } from '@/entities/board';
import { NewBoard } from '@/entities/board/ui/new-board';

function App() {
  return (
    <>
      <BoardFacade />
      <NewBoard />
    </>
  );
}

export default App;
