import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Layout } from "@/pages/components/Layout";

import { CardApiProvider, cardsApi, ColumnApiProvider, columnsApi } from "@/services";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnApiProvider value={columnsApi}>
      <CardApiProvider value={cardsApi}>
        <Layout />
      </CardApiProvider>
    </ColumnApiProvider>
  </StrictMode>,
);
