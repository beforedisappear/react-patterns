import { PropsWithChildren } from "react";
import type { ModalsContext as ModalsContextType } from "../interfaces";
import { ModalsContext } from "./ModalsContext";

export const ModalsProvider = ({
  children,
  modals,
}: PropsWithChildren<{ modals: ModalsContextType }>) => {
  return (
    <ModalsContext.Provider value={modals}>{children}</ModalsContext.Provider>
  );
};
