import { BoardApiContext, BoardApiContextType } from "./BoardApiContext";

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
