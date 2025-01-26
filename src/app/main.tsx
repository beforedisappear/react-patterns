import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";



import { ColumnApiProvider } from "@/features/board/column/hooks/columnActionContext";
import { CardApiProvider } from "@/features/board/card/hooks/cardActionContext";
import { columnsApi } from "@/features/board/column/services/columnsApi";
import { cardsApi } from "@/features/board/card/services/cardsApi";
import { Layout } from "@/pages/components/Layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <Layout />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
