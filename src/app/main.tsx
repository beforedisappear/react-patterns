import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./index.css";
import {
  cardsApi,
  CardsApiProvider,
  columnsApi,
  ColumnsApiProvider,
  usersApi,
  UsersApiProvider,
} from "@/services/board";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UsersApiProvider value={usersApi}>
      <CardsApiProvider value={cardsApi}>
        <ColumnsApiProvider value={columnsApi}>
          <RouterProvider router={router} />
        </ColumnsApiProvider>
      </CardsApiProvider>
    </UsersApiProvider>
  </StrictMode>,
);
