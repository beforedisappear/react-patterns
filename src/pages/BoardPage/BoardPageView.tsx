import {
  AddCardModal,
  EditCardModal,
  // CardModalProvider,
} from "@/features/ManageCard";
import {
  AddColumnModal,
  EditColumnModal,
  // ColumnModalProvider,
} from "@/features/ManageColumn";
import { Board } from "@/features/Board";
import { useCards, useColumns } from "@/services/board";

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
