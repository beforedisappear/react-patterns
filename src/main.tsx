import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { ColumnsApiProvider, columnsApi } from "@/columns";
import { CardsApiProvider, cardsApi } from "@/cards";
import { UsersApiProvider, usersApi } from "@/users";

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
