import { useColumnRepository } from "./column-repository.tsx";
import { Column } from "../../domain";
import { useEffect, useState } from "react";

export const useColumns = () => {
  const columnRepo = useColumnRepository();
  const [columns, setColumns] = useState<Column[]>([]);
  const getColumns = async () => {
    const columns = await columnRepo.getColumns();
    setColumns(columns);
  };
  useEffect(() => {
    getColumns().then();
  }, []);

  const createColumn = async (title: string, order: number) => {
    await columnRepo.createColumn({ title, order });
    await getColumns();
  };

  const updateColumn = async ({
    title,
    order,
    id,
  }: {
    id: string;
    title: string;
    order: number;
  }) => {
    await columnRepo.updateColumn({ id, title, order });
    await getColumns();
  };

  const deleteColumn = async (id: string) => {
    await columnRepo.deleteColumn(id);
    await getColumns();
  };

  return { columns, createColumn, updateColumn, deleteColumn, getColumns };
};
