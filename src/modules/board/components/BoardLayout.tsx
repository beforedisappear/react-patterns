import { Layout } from "@/ui/Layout";
import { CardModalProvider } from "../../cardModal";
import { ColumnModalProvider } from "../../columnModal";
import { BoardApiContext } from "../model/BoardApiContext";
import { boardApi } from "../api/boardApi";

interface BoardLayoutProps {
  children: React.ReactNode;
}

export function BoardLayout({ children }: BoardLayoutProps) {
  return (
    <CardModalProvider>
      <ColumnModalProvider>
        <BoardApiContext.Provider value={boardApi}>
          <Layout>{children}</Layout>
        </BoardApiContext.Provider>
      </ColumnModalProvider>
    </CardModalProvider>
  );
}
