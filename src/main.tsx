import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Trello } from "./modules/trello/ui";
import { CardsRepositoryProvider } from "./modules/trello/model/cards/cards-repository.tsx";
import { cardsRepository } from "./modules/trello/model/cards/cards-repository-impl.ts";
import { ColumnsRepositoryProvider } from "./modules/trello/model/columns/column-repository.tsx";
import { columnRepository } from "./modules/trello/model/columns/column-repository-impl.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*<App />*/}
    <CardsRepositoryProvider value={cardsRepository}>
      <ColumnsRepositoryProvider value={columnRepository}>
        <Trello />
      </ColumnsRepositoryProvider>
    </CardsRepositoryProvider>
  </StrictMode>,
);
