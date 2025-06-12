import { Board } from "@/modules/board";
import UsersList from "@/modules/users/users-list";
import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "./components/layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        loader: () => redirect("/board"),
      },
      {
        path: "/board",
        element: <Board />,
      },
      {
        path: "/users",
        element: <UsersList />,
      },
    ],
  },
]);
