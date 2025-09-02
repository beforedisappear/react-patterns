import { createContext, FC, ReactNode, useContext } from "react";
import useModalOpen from "./useModalOpen.ts";

export type AppModalContextProps = ReturnType<typeof useModalOpen>

const AppModalContext = createContext<AppModalContextProps  | null>(null)

export function useModalContext() {
  const handlers = useContext(AppModalContext);

  if (!handlers) {
    throw new Error("useModalContext must be used within a AppModalProvider");
  }

  return handlers;
}

export const AppModalProvider: FC<{value?: AppModalContextProps; children: ReactNode}> = ({children, value}) => {
  const modalApi = useModalOpen()

  return <AppModalContext.Provider value={value || modalApi}>{children}</AppModalContext.Provider>;
}