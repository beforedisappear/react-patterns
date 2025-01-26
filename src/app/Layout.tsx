import { Board } from "@/pages/board/mediator/Board";
import "./index.css";
import { ModalColumn } from "@/widgets/modals/modalColumn/components/ModalColumn";
import { ModalCard } from "@/widgets/modals/modalCard/components/ModalCard";
import { useModalColumn } from "@/widgets/modals/modalColumn/hooks/useModalColumn";
import { useModalCard } from "@/widgets/modals/modalCard/hooks/useModalCard";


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
