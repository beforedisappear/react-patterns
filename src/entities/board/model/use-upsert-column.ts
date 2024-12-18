import { Store } from "../../../shared/store";
import { patchApiColumn, postApiCards } from "../../../shared/api";

export const useUpsertColumn = ({ columns, setColumns }: Store) => {
  const createColumn = async (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    await postApiCards(newColumn);

    setColumns([...columns, newColumn]);
  };

  const updateColumn = async (id: string, title: string, order: number) => {
    const updatedColumn = await patchApiColumn(id, {
      title,
      order,
    });
    setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
  };

  return {
    createColumn,
    updateColumn,
  };
};
