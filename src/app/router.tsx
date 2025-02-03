import { createBrowserRouter, redirect } from "react-router";
import {
  SearchBoardProvider,
  UnassignedStorageProvider,
} from "@/features/board-group";
import { BoardPage } from "@/pages/board-page";
import { UsersPage } from "@/pages/users-page";
import { App } from "./components/app";
import { UsersSearchProvider } from "@/features/users-group";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <SearchBoardProvider>
        <UnassignedStorageProvider>
          <UsersSearchProvider>
            <App />
          </UsersSearchProvider>
        </UnassignedStorageProvider>
      </SearchBoardProvider>
    ),
    children: [
      {
        index: true,
        loader: () => redirect("/board"),
      },
      {
        path: "/board",
        element: <BoardPage />,
      },
      {
        path: "/users",
        element: <UsersPage />,
      },
    ],
  },
]);
