import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Trello } from "./modules/trello/board/ui";
import { CardsRepositoryProvider } from "./services/board/model/card/cards-repository.tsx";
import { cardsRepository } from "./services/board/model/card/cards-repository-impl.ts";
import { ColumnsRepositoryProvider } from "./services/board/model/column/column-repository.tsx";
import { columnRepository } from "./services/board/model/column/column-repository-impl.ts";
import { ColumnModalContext } from "./modules/trello/board-modal/column/model/column-modal-context.tsx";
import { BoardModalProvider } from "./modules/trello/board-modal/card/model/use-board-modal-context.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CardsRepositoryProvider value={cardsRepository}>
      <ColumnsRepositoryProvider value={columnRepository}>
        <BoardModalProvider>
          <ColumnModalContext>
            <Trello />
          </ColumnModalContext>
        </BoardModalProvider>
      </ColumnsRepositoryProvider>
    </CardsRepositoryProvider>
  </StrictMode>,
);
