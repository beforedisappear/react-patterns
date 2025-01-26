import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { ColumnApiProvider } from "@/modules/board/column/hooks/columnActionContext";
import { CardApiProvider } from "@/modules/board/card/hooks/cardActionContext";
import { columnsApi } from "@/modules/board/column/services/columnsApi";
import { cardsApi } from "@/modules/board/card/services/cardsApi";

import { Layout } from "./Layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <Layout />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
