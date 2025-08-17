import { AddCardModal, EditCardModal } from "@/features/ManageCard";
import { AddColumnModal, EditColumnModal } from "@/features/ManageColumn";
import { Board } from "@/features/Board";

export function BoardPageView() {
  return (
    <>
      <Board />
      <AddCardModal />
      <EditCardModal />
      <AddColumnModal />
      <EditColumnModal />
    </>
  );
}
