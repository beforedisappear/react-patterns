import { createBrowserRouter, redirect } from "react-router-dom";

import { Layout } from "./components/layout";
import { ColumnsApiProvider } from "../hooks/columns-api-context";
import { cardsApi, columnsApi } from "../services";
import { CardsApiProvider } from "../hooks/cards-api-context";
import App from "../App";
import UsersList from "../UsersList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ColumnsApiProvider value={columnsApi}>
        <CardsApiProvider value={cardsApi}>
          <Layout />
        </CardsApiProvider>
      </ColumnsApiProvider>
    ),
    children: [
      {
        index: true,
        loader: () => redirect("/board"),
      },
      {
        path: "/board",
        element: <App />,
      },
      {
        path: "/users",
        element: <UsersList />,
      },
    ],
  },
]);
