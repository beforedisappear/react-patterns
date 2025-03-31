import { useCards } from '@/features/card';
import { CardAddModal, CardEditModal, ColumnAddModal, ColumnEditModal } from '@/features/modals';
import { useColumns } from '@/features/column';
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
