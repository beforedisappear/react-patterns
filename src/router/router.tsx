import { createBrowserRouter, redirect } from "react-router-dom";

import { Layout } from "@/shared";
import TasksDesk from "@/modules/task-board";
import UsersList from "@/modules/user-management";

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
        element: <TasksDesk />,
      },
      {
        path: "/users",
        element: <UsersList />,
      },
    ],
  },
]);
