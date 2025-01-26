import "./index.css";
import { ModalColumn } from "@/modules/modals/modalColumn/components/ModalColumn";
import { ModalCard } from "@/modules/modals/modalCard/components/ModalCard";
import { useModalCard } from "@/modules/modals/modalCard/hooks/useModalCard";
import { useModalColumn } from "@/modules/modals/modalColumn/hooks/useModalColumn";
import { Board } from "@/modules/board/mediator/Board";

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
