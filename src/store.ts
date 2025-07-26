import { create } from 'zustand'
import useDragAndDrop from "./hooks/useDragAndDrop.ts";
import { useMemo } from "react";
import { useCards } from "./hooks/useCards.ts";
import { useColumns } from "./hooks/useColumns.ts";
import { ICard, IColumn } from "./modules/types.ts";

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
    updateCard: (id: string, title: string, description: string, columnId: string | null, order: number) => Promise<void>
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
