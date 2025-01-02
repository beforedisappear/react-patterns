type IdKey<T> = keyof T;

export const addItem = <T>({ items, item }: { items: T[]; item: T }): T[] => {
  return [...items, item];
};

const DEFAULT_ID_KEY = "id";

export const updateItemById = <T>({
  items,
  updateItem,
  id,
  idKey,
}: {
  items: T[];
  updateItem: T | ((prevItem: T) => T);
  id: T[IdKey<T>];
  idKey?: IdKey<T>;
}): T[] => {
  const ensuredIdKey = idKey ?? (DEFAULT_ID_KEY as IdKey<T>);

  return items.map((item) =>
    item[ensuredIdKey] === id
      ? typeof updateItem === "function"
        ? (updateItem as (prevItem: T) => T)(item)
        : updateItem
      : item,
  );
};

export const removeItemById = <T>({
  items,
  idKey,
  id,
}: {
  items: T[];
  id: T[IdKey<T>];
  idKey?: IdKey<T>;
}): T[] => {
  const ensuredIdKey = idKey ?? (DEFAULT_ID_KEY as IdKey<T>);

  return items.filter((item) => item[ensuredIdKey] !== id);
};
