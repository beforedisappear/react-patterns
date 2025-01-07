import { ReactNode } from 'react';

type Props = {
  header: ReactNode;
  thead: ReactNode;
  tbody: ReactNode;
};

export const UsersListLayout = (props: Props) => {
  const { header, tbody, thead } = props;
  return (
    <div className="container mx-auto p-4">
      {header}
      <div className="bg-white shadow-md rounded">
        <table className="min-w-full">
          <thead>{thead}</thead>
          <tbody>{tbody}</tbody>
        </table>
      </div>
    </div>
  );
};
