import { BoardPage } from '@/pages/board-page';
import { UsersPage } from '@/pages/users-page';

import { ROUTES } from '@/kernel/router';

import { Layout } from './layout';
import { createBrowserRouter, redirect } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        loader: () => redirect(ROUTES.board),
      },
      {
        path: ROUTES.board,
        element: <BoardPage />,
      },
      {
        path: ROUTES.users,
        element: <UsersPage />,
      },
    ],
  },
]);
