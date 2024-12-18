export interface Column {
  id: string;
  title: string;
  order: number;
}

export type ColumnFormData = {
  columnTitle: string;
};
