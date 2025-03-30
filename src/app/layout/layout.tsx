import { useCards } from '@/modules/board/card';
import { CardAddModal, CardEditModal, ColumnAddModal, ColumnEditModal } from '@/modules/modals';
import { useColumns } from '@/modules/board/column';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
  const cards = useCards({ shouldFetch: false });
  const columns = useColumns({ shouldFetch: false });

  return (
    <>
      <header />
      <main>
        <Outlet />
      </main>
      <footer />
      <ColumnAddModal createColumn={columns.createColumn} />
      <ColumnEditModal updateColumn={columns.updateColumn} />
      <CardAddModal createCard={cards.createCard} />
      <CardEditModal columns={columns.columns} updateCard={cards.updateCard} />
    </>
  );
};
