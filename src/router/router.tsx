import { CardssApiProvider } from "@/hooks/cards-api-context";
import { ColumnsApiProvider } from "@/hooks/columns-api-context";
import { createBrowserRouter, redirect } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { cardsApi, columnsApi, Todolist } from "@/modules/todolist";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ColumnsApiProvider value={columnsApi}>
        <CardssApiProvider value={cardsApi}>
          <Layout />
        </CardssApiProvider>
      </ColumnsApiProvider>
    ),
    children: [
      {
        index: true,
        loader: () => redirect("/cards"),
      },
      {
        path: "/cards",
        element: <Todolist />,
      },
    ],
  },
]);
