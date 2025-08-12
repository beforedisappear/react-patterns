import { createBrowserRouter, redirect } from "react-router-dom";

import { ColumnsApiProvider, columnsApi } from "@/modules/columns";
import { CardsApiProvider, cardsApi } from "@/modules/cards";

import { Layout } from "./components/layout";
import { TasksDesk } from "./routes";
import { UsersList } from "./routes";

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
        element: <TasksDesk />,
      },
      {
        path: "/users",
        element: <UsersList />,
      },
    ],
  },
]);
