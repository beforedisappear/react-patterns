import {
  AddCardModal,
  EditCardModal,
  // CardModalProvider,
} from "@/modules/cardModal";
import {
  AddColumnModal,
  EditColumnModal,
  // ColumnModalProvider,
} from "@/modules/columnModal";
import { Board, useCards, useColumns } from "@/modules/board";

export function BoardPage() {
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
