import { createBrowserRouter, redirect } from "react-router";
import {
  SearchBoardProvider,
  UnassignedStorageProvider,
} from "@/features/board";
import { BoardPage } from "@/pages/board-page";
import { UsersPage } from "@/pages/users-page";
import { App } from "./components/app";
import { UsersSearchProvider } from "@/features/users";
import { routes } from "@/kernel/routes";

export const router = createBrowserRouter([
  {
    path: routes.home,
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
        loader: () => redirect(routes.board),
      },
      {
        path: routes.board,
        element: <BoardPage />,
      },
      {
        path: routes.users,
        element: <UsersPage />,
      },
    ],
  },
]);
