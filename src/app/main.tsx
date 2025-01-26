import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";


import { Layout } from "./Layout";
import { ColumnApiProvider } from "@/pages/board/column/hooks/columnActionContext";
import { CardApiProvider } from "@/pages/board/card/hooks/cardActionContext";
import { columnsApi } from "@/pages/board/column/services/columnsApi";
import { cardsApi } from "@/pages/board/card/services/cardsApi";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <Layout />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
