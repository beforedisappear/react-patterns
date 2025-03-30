export type GLobalModalEvents = {
  openAddColumnModal: void;
  openEditColumnModal: Column;
  openAddCardModal: { columnId: string };
  openEditCardModal: { card: Card };
};
