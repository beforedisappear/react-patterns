import { createBrowserRouter } from "react-router";
import { Layout } from "../components/Layout";
import { BoardPage } from "@/pages/BoardPage";
import { UserListPage } from "@/pages/UserListPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <BoardPage />,
      },
      {
        path: "/users",
        element: <UserListPage />,
      },
    ],
  },
  {
    path: "*",
    element: <div>Not Found</div>,
  },
]);
