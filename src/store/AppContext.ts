import { createContext, useContext } from "react";
import useDragAndDropStore, { useColumnsAndCardsStore } from "../store.ts";

type AppContextType = {
  dndStore: ReturnType<typeof useDragAndDropStore>
  columnsCardsStore: ReturnType<typeof useColumnsAndCardsStore>
}
export const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useDragAndDropContext must be used within a DragAndDropProvider");
  }
  return context;
};