export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  assign: string | null;
}
