export const sortByOrder = <T extends { order: number }>(cards: T[]) => {
  return cards.sort((a, b) => a.order - b.order);
};
