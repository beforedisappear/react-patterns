import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ColumnsApiProvider } from "./hooks/columns-api-context.tsx";
import { CardsApiProvider } from "./hooks/cards-api-context.tsx";
import { RouterProvider } from "react-router-dom";
import { columnsApi, cardsApi, usersApi } from "./services";
import { router } from "./router/router.tsx";
import { UsersApiProvider } from "./hooks/users-api-context.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ColumnsApiProvider value={columnsApi}>
      <CardsApiProvider value={cardsApi}>
        <UsersApiProvider value={usersApi}>
          <RouterProvider router={router} />
        </UsersApiProvider>
      </CardsApiProvider>
    </ColumnsApiProvider>
  </StrictMode>,
);
