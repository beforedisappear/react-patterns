import { Board } from "@/board";
import { ModalsProvider, useModals } from "@/modals";
import UsersList from "@/users/users-list";
import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "./components/layout";

const Root = () => {
  const modalsService = useModals();

  return (
    <ModalsProvider value={modalsService}>
      <Layout />
    </ModalsProvider>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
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
