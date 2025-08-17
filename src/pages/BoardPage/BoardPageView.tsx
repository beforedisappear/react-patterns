import {
  AddCardModal,
  EditCardModal,
  // CardModalProvider,
} from "@/widgets/cardModal";
import {
  AddColumnModal,
  EditColumnModal,
  // ColumnModalProvider,
} from "@/widgets/columnModal";
import { Board, useCards, useColumns } from "@/widgets/board";

export function BoardPageView() {
  const { createCard, updateCard, cards, setCards } = useCards({
    shouldFetch: false,
  });
  const { createColumn, updateColumn, columns } = useColumns({
    cards,
    setCards,
    shouldFetch: false,
  });

  return (
    <>
      {/* <CardModalProvider> */}
      {/* <ColumnModalProvider> */}
      <Board />
      <AddCardModal createCard={createCard} />
      <EditCardModal columns={columns} updateCard={updateCard} />
      <AddColumnModal createColumn={createColumn} />
      <EditColumnModal updateColumn={updateColumn} />
      {/* </ColumnModalProvider> */}
      {/* </CardModalProvider> */}
    </>
  );
}
