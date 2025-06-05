import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ColumnsApiProvider } from "./hooks/columns-api-context.tsx";
import { columnsApi } from "./services/columns-api.ts";
import { CardssApiProvider } from "./hooks/cards-api-context.tsx";
import { cardsApi } from "./services/cards-api.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnsApiProvider value={columnsApi}>
      <CardssApiProvider value={cardsApi}>
        <App />
      </CardssApiProvider>
    </ColumnsApiProvider>
    ,
  </StrictMode>,
);
