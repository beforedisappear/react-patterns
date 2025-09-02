import { createBrowserRouter, redirect } from "react-router-dom";
import { TodoPage } from "../pages/todo";
import { UsersPage } from "../pages/user";
import Layout from './Layout.tsx'

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout />
    ),
    children: [
      {
        index: true,
        loader: () => redirect("/todo"),
      },
      {
        path: "/todo",
        element: <TodoPage />,
      },
      {
        path: "/users",
        element: <UsersPage />,
      },
    ],
  },
]);
