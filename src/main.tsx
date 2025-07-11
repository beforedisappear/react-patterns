import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { ColumnsApiProvider, columnsApi } from "@/modules/columns";
import { CardsApiProvider, cardsApi } from "@/modules/cards";
import { UsersApiProvider, usersApi } from "@/modules/users";

import { router } from "./router/router.tsx";

import "./index.css";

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
