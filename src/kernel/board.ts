export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  assigneeId?: string | null;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}
