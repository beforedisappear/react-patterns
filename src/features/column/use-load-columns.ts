import { useEffect, useState } from "react";
import { Column, columnsApi } from "../../entities/columns";

export const useLoadColumns = () => {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    columnsApi
      .getColumns()
      .then((response) => setColumns(response.data))
      .catch(console.error);
  }, []);

  const refetchColumns = async () => {
    columnsApi
      .getColumns()
      .then((response) => setColumns(response.data))
      .catch(console.error);
  };

  return {
    columns,
    refetchColumns,
  };
};
