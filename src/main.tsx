import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CardApiProvider } from "./components/hooks/cardActionContext.tsx";
import { cardsApi } from "./components/service/cardsApi.ts";
import { ColumnApiProvider } from "./components/hooks/columnActionContext.tsx";
import { columnsApi } from "./components/service/columnsApi.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <App />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
