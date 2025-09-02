import { create } from 'zustand'
import useDragAndDrop from "./services/useDragAndDrop.ts";
import { useMemo } from "react";
import { useCards } from "./services/useCards.ts";
import { useColumns } from "./services/useColumns.ts";
import { ICard, IColumn } from "./shared/types.ts";

type DragAndDropState = ReturnType<typeof useDragAndDrop>
type CardsState = ReturnType<typeof useCards>
type ColumnsState = ReturnType<typeof useColumns>

export const useDragAndDropStore = (
  {
    columns,
    cards,
    updateCard,
    setCards,
    setColumns,
  }:{
    columns: IColumn[]
    cards: ICard[]
    updateCard: (card: ICard) => Promise<void>
    setCards: React.Dispatch<React.SetStateAction<ICard[]>>
    setColumns: React.Dispatch<React.SetStateAction<IColumn[]>>
  }) => {
  const dragAndDropMethods= useDragAndDrop({ columns, cards, setColumns, setCards, updateCard })

  return useMemo(() => create<DragAndDropState>(() => ({
    ...dragAndDropMethods
  })), [dragAndDropMethods]);
}

export const useColumnsAndCardsStore = () => {
  const cardsMethods= useCards()
  const columnsMethods = useColumns({ deleteCard: cardsMethods.deleteCard })

  return useMemo(() => create<CardsState & ColumnsState>(() => ({
    ...cardsMethods, ...columnsMethods
  })), [cardsMethods, columnsMethods]);
}

export default useDragAndDropStore
