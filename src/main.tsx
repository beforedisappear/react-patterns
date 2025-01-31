import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CardsApiProvider } from "./hooks/cards-api-context.tsx";
import { ColumnsApiProvider } from "./hooks/columns-api-context.tsx";
import { cardsApi } from "./services/cards-api.ts";
import { columnsApi } from "./services/columns-api.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CardsApiProvider value={cardsApi}>
      <ColumnsApiProvider value={columnsApi}>
        <App />
      </ColumnsApiProvider>
    </CardsApiProvider>
  </StrictMode>,
);
