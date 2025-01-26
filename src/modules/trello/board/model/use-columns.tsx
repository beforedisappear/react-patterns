import { useColumnRepository } from "../../../../services/board/model/column/column-repository.tsx";
import { Column } from "../../../../services/board/domain";
import { useEffect, useState } from "react";

export const useColumns = () => {
  const columnRepo = useColumnRepository();
  const [columns, setColumns] = useState<Column[]>([]);

  const getColumns = async () => {
    const columns = await columnRepo.getColumns();
    setColumns(columns);
  };

  const createColumn = async (title: string, order: number) => {
    await columnRepo.createColumn({ title, order });
    await getColumns();
  };

  const updateColumn = async ({
    params,
  }: {
    params: Omit<Column, "order">;
  }) => {
    await columnRepo.updateColumn({
      id: params.id,
      title: params.title,
    });
    await getColumns();
  };

  const moveColumn = async ({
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

  useEffect(() => {
    getColumns().then();
  }, []);

  return {
    columns,
    createColumn,
    updateColumn,
    deleteColumn,
    moveColumn,
  };
};
