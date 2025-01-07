import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import { ColumnApiProvider } from "./column/hooks/columnActionContext.tsx";
import { columnsApi } from "./column/services/columnsApi.ts";
import { cardsApi } from "./card/services/cardsApi.ts";
import { CardApiProvider } from "./card/hooks/cardActionContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <App />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
