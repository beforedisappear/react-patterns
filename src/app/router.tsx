import { createBrowserRouter, redirect } from 'react-router-dom';
import { Layout } from './layout/layout';
import { CardAddModal, CardEditModal, ColumnAddModal, ColumnEditModal } from '@/features/modals';
import { ApiProvider, cardApi, columnApi } from '@/shared/service';
import { Board } from '@/pages/board';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ApiProvider value={{ columnApi, cardApi }}>
        <Layout />
        <ColumnAddModal />
        <ColumnEditModal />
        <CardAddModal />
        <CardEditModal />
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
