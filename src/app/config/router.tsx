import { createBrowserRouter } from "react-router";
import { Layout } from "../components/Layout";
import { BoardPage } from "../components/BoardPage";
import { UserListPage } from "../components/UserListPage";
import { BoardApiProvider, boardApi } from "@/modules/board";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: (
          <BoardApiProvider value={boardApi}>
            <BoardPage />
          </BoardApiProvider>
        ),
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
