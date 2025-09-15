import { AddCardModal, EditCardModal } from "@/features/ManageCard";
import { AddColumnModal, EditColumnModal } from "@/features/ManageColumn";
import { Board } from "@/features/Board";
import { BoardApiProvider, boardApi } from "@/services/board";

export function BoardPage() {
  return (
    <BoardApiProvider value={boardApi}>
      <Board />
      <AddCardModal />
      <EditCardModal />
      <AddColumnModal />
      <EditColumnModal />
    </BoardApiProvider>
  );
}
