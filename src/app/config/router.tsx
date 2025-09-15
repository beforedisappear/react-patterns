import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "../components/Layout";
import { BoardPage } from "@/pages/BoardPage";
import { UserListPage } from "@/pages/UserListPage";
import { routes } from "@/kernel/routes";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        loader: () => redirect(routes.board),
      },
      {
        path: routes.board,
        element: <BoardPage />,
      },
      {
        path: routes.userList,
        element: <UserListPage />,
      },
    ],
  },
  {
    path: "*",
    element: <div>Not Found</div>,
  },
]);
