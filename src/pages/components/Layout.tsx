import { useModalCard } from "@/features/manage-board/modalCard/hooks/useModalCard";

import { ModalColumn } from "@/features/manage-board/modalColumn/components/ModalColumn";
import { ModalCard } from "@/features/manage-board/modalCard/components/ModalCard";
import { useModalColumn } from "@/features/manage-board/modalColumn/hooks/useModalColumn";
import { Board } from "@/features/board/mediator/Board";



export const Layout = () => {
  const { updateActiveColumnId, toggleCardModal, updateEditingCard } =
    useModalCard();
  const { toggleColumnModal, updateEditingColumn } = useModalColumn();
  return (
    <div className="min-h-screen w-400 bg-gray-100 p-8">
      <div className="mb-8">
        <Board
          updateActiveColumnId={updateActiveColumnId}
          toggleCardModal={toggleCardModal}
          updateEditingCard={updateEditingCard}
          toggleColumnModal={toggleColumnModal}
          updateEditingColumn={updateEditingColumn}
        />
        <ModalColumn />
        <ModalCard />
      </div>
    </div>
  );
};
