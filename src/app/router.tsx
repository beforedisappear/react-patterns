import { createBrowserRouter } from "react-router-dom";

import { ROOT_ROUTE, USERS_ROUTE } from "@/kernel/routing.ts";

import { BoardPage } from "@/pages/board";
import { UsersPage } from "@/pages/users";

import { Layout } from "./ui/layout";

export const router = createBrowserRouter([
  {
    path: ROOT_ROUTE,
    element: <Layout />,
    children: [
      {
        index: true,
        element: <BoardPage />,
      },
      {
        path: USERS_ROUTE,
        element: <UsersPage />,
      },
    ],
  },
]);
