import { createBrowserRouter, redirect } from 'react-router-dom';
import { Layout } from './layout/layout';
import { ApiProvider, cardApi, columnApi } from '@/shared/service';
import { Board } from '@/modules/board';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ApiProvider value={{ columnApi, cardApi }}>
        <Layout />
      </ApiProvider>
    ),
    children: [
      {
        index: true,
        loader: () => redirect('/board'),
      },
      {
        path: '/board',
        element: <Board />,
      },
    ],
  },
]);
