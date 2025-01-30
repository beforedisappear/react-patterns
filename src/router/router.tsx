import { createBrowserRouter, redirect } from "react-router";
import {
  CardsApiProvider,
  ColumnsApiProvider,
  SearchBoardProvider,
  UnassignedStorageProvider,
  cardsApi,
  columnsApi,
  Board,
} from "@/board";
import { ModalProvider } from "@/modals";
import { UsersList, UsersListSelect } from "../users";
import { App } from "./components/app";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ModalProvider>
        <CardsApiProvider value={cardsApi}>
          <ColumnsApiProvider value={columnsApi}>
            <SearchBoardProvider>
              <UnassignedStorageProvider>
                <App />
              </UnassignedStorageProvider>
            </SearchBoardProvider>
          </ColumnsApiProvider>
        </CardsApiProvider>
      </ModalProvider>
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
