import { Board } from "@/modules/board";
import { UserList } from "@/modules/userList";
import { Header } from "@/modules/header";
import { Layout } from "@/ui/Layout";
import { createBrowserRouter, RouterProvider } from "react-router";

export default function App() {
  const router = createBrowserRouter([
    {
      element: <Layout header={<Header />} />,
      children: [
        {
          path: "/",
          element: <Board />,
        },
        {
          path: "/users",
          element: <UserList />,
        },
      ],
    },
    {
      path: "*",
      element: <div>Not Found</div>,
    },
  ]);

  return <RouterProvider router={router} />;
}
