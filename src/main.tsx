import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ColumnsApiProvider } from "./hooks/columns-api-context.tsx";
import { CardsApiProvider } from "./hooks/cardss-api-context.tsx";
import { columnsApi, cardsApi } from "./services";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnsApiProvider value={columnsApi}>
      <CardsApiProvider value={cardsApi}>
        <App />
      </CardsApiProvider>
    </ColumnsApiProvider>
  </StrictMode>,
);
