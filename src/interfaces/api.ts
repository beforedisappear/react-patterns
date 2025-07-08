export interface GenericEntity {
  id: string;
  [key: string]: unknown;
}

export interface GenericApiService<T extends GenericEntity> {
  fetch: () => Promise<T[]>;
  create: (entity: Omit<T, "id">) => Promise<T | Response>;
  update: (entity: T) => Promise<T>;
  delete: (id: T["id"]) => Promise<void | Response>;
}