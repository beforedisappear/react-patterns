import { BoardApiContext, BoardApiContextType } from "./BoardApiContext";

export function BoardApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: BoardApiContextType;
}) {
  return (
    <BoardApiContext.Provider value={value}>
      {children}
    </BoardApiContext.Provider>
  );
}
