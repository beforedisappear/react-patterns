import { BoardApiContext } from "./BoardApiContext";
import type { BoardApiContextType } from "./types";

interface Props {
  children: React.ReactNode;
  value: BoardApiContextType;
}

export function BoardApiProvider({ children, value }: Props) {
  return (
    <BoardApiContext.Provider value={value}>
      {children}
    </BoardApiContext.Provider>
  );
}
