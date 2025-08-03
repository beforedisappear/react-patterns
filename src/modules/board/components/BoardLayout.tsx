import { BoardWrapper } from "./BoardWrapper";
import { CardModalProvider } from "../../cardModal";
import { ColumnModalProvider } from "../../columnModal";
import { BoardApiContext } from "../model/BoardApiContext";
import { boardApi } from "../api/board.api.ts";

interface BoardLayoutProps {
  children: React.ReactNode;
}

export function BoardLayout({ children }: BoardLayoutProps) {
  return (
    <CardModalProvider>
      <ColumnModalProvider>
        <BoardApiContext.Provider value={boardApi}>
          <BoardWrapper>{children}</BoardWrapper>
        </BoardApiContext.Provider>
      </ColumnModalProvider>
    </CardModalProvider>
  );
}
