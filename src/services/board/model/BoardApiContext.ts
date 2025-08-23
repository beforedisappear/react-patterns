import { createContext } from "react";
import type { BoardApiContextType } from "./types";

export const BoardApiContext = createContext<BoardApiContextType | null>(null);
