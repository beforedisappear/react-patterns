import { createBrowserRouter } from "react-router-dom";

import { ROOT_ROUTE, USERS_ROUTE } from "@/kernel/routing";

import { BoardPage } from "@/pages/board";
import { UsersPage } from "@/pages/users";

import { AppLayout } from "./facade/app-layout";

export const router = createBrowserRouter([
  {
    path: ROOT_ROUTE,
    element: <AppLayout />,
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
