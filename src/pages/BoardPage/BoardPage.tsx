import { BoardApiProvider, boardApi } from "@/widgets/board";
import { BoardPageView } from "./BoardPageView";

export function BoardPage() {
  return (
    <BoardApiProvider value={boardApi}>
      <BoardPageView />
    </BoardApiProvider>
  );
}
