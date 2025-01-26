import { useModalCard } from "@/features/modals/modalCard/hooks/useModalCard";
import "./index.css";

import { ModalColumn } from "@/features/modals/modalColumn/components/ModalColumn";
import { ModalCard } from "@/features/modals/modalCard/components/ModalCard";
import { useModalColumn } from "@/features/modals/modalColumn/hooks/useModalColumn";
import { Board } from "@/features/board/mediator/Board";



export const Layout = () => {
  const { updateActiveColumnId, toggleCardModal, updateEditingCard } =
    useModalCard();
  const { toggleColumnModal, updateEditingColumn } = useModalColumn();
  return (
    <>
      <Board
        updateActiveColumnId={updateActiveColumnId}
        toggleCardModal={toggleCardModal}
        updateEditingCard={updateEditingCard}
        toggleColumnModal={toggleColumnModal}
        updateEditingColumn={updateEditingColumn}
      />
      <ModalColumn />
      <ModalCard />
    </>
  );
};
