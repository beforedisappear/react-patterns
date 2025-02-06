import { Board } from "@/features/board";
import {
  AddCardModal,
  AddColumnModal,
  EditCardModal,
  EditColumnModal,
} from "@/features/manage";

export function BoardPage() {
  return (
    <div className="flex gap-4 overflow-x-auto">
      <Board />

      <AddColumnModal />
      <AddCardModal />
      <EditColumnModal />
      <EditCardModal />
    </div>
  );
}
