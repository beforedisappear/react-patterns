import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { CardApiProvider, cardsApi, ColumnApiProvider, columnsApi } from "@/services";
import { BoardPage } from "@/pages/board";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <BoardPage />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
