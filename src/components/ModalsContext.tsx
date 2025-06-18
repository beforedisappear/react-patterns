import { createContext } from "react";
import type { ModalsContext as ModalsContextType } from "../interfaces";

export const ModalsContext = createContext<ModalsContextType>({
  editCard: {
    action: () => {},
    render: () => null,
  },
  editColumn: {
    action: () => {},
    render: () => null,
  },
  addCard: {
    action: () => {},
    render: () => null,
  },
  addColumn: {
    action: () => {},
    render: () => null,
  },
});
