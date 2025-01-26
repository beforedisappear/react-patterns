import { Column, ColumnId } from "../../domain";
import { createContext, useContext } from "react";

export interface ColumnRepository {
  getColumns(): Promise<Column[]>;
  createColumn({
    title,
    order,
  }: {
    title: string;
    order: number;
  }): Promise<Column>;
  updateColumn({
    id,
    title,
    order,
  }: {
    id: ColumnId;
    title: string;
    order?: number;
  }): Promise<Column>;
  deleteColumn(id: ColumnId): Promise<void>;
}
export const columnRepository = createContext<ColumnRepository | null>(null);

export function useColumnRepository(): ColumnRepository {
  const repository = useContext(columnRepository);
  if (!repository) {
    throw new Error(
      "useColumnRepository must be used within a ColumnRepositoryProvider",
    );
  }
  return repository;
}

export const ColumnsRepositoryProvider = ({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ColumnRepository;
}) => {
  return (
    <columnRepository.Provider value={value}>
      {children}
    </columnRepository.Provider>
  );
};
