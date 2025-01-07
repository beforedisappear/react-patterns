import { createBrowserRouter } from "react-router-dom";
import { BoardPage } from "../pages/board";
import { UserPage } from "../pages/user";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: BoardPage,
  },
  {
    path: "/user",
    Component: UserPage,
  },
]);
