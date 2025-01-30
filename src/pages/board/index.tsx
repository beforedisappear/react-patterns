import { useModalCard } from "@/features/index"
import { ModalColumn } from "@/features/index";
import { ModalCard } from "@/features/index";
import { useModalColumn } from "@/features/index";
import { Board } from "@/features/index";

export const BoardPage = () => {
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
