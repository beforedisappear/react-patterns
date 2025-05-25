import useDragAndDropStore, { useColumnsAndCardsStore } from "../store.ts";
import { AppContext } from "./AppContext.ts";
import { ReactNode, useMemo } from "react";

export function AppProvider({
 children,
}: { children: ReactNode }) {
  const columnsCardsStore = useColumnsAndCardsStore()
  const { columns, setColumns, cards, setCards, updateCard, searchQuery } = columnsCardsStore()
  const dndStore = useDragAndDropStore({ columns, setColumns, cards, setCards, updateCard });
  const { draggedCard, dragOverCardId, draggedColumn, dragOverColumnId } = dndStore()

  const storeContextValue = useMemo(
    () => ({ dndStore, columnsCardsStore }),
    [columns, cards, draggedCard, dragOverCardId, draggedColumn, dragOverColumnId, searchQuery ]);

  return (
    <AppContext.Provider value={storeContextValue}>
      {children}
    </AppContext.Provider>
  );
}
