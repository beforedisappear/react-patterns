import { createBrowserRouter, redirect } from "react-router";
import {
  SearchBoardProvider,
  UnassignedStorageProvider,
  Board,
} from "@/modules/board";
// import { ModalProvider } from "@/modules/modals";
import { UsersList, UsersListSelect } from "@/modules/users";
import { App } from "./components/app";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      // <ModalProvider>
      <SearchBoardProvider>
        <UnassignedStorageProvider>
          <App />
        </UnassignedStorageProvider>
      </SearchBoardProvider>
      // </ModalProvider>
    ),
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
        element: (
          <>
            <UsersList />
            <UsersListSelect selectedUserId="1" onSelect={() => {}} />
          </>
        ),
      },
    ],
  },
]);
