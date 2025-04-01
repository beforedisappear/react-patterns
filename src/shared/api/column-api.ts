import { API_BASE_URL } from '../config/api';

export const columnApi = {
  getColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    if (!response.ok) {
      throw new Error('Response of "fetchColumns" was not ok');
    }
    const data = await response.json();
    return data as Column[];
  },
  createColumn: async (title: string) => {
    const columns = await columnApi.getColumns();
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };

    const response = await fetch(`${API_BASE_URL}/columns`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newColumn),
    });
    if (!response.ok) {
      throw new Error('Response of "createColumn" was not ok');
    }
    const createdColumn = await response.json();
    return createdColumn as Column;
  },
  updateColumn: async ({ id, order, title }: { id: string; title: string; order: number }) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, order }),
    });
    if (!response.ok) {
      throw new Error('Response of "updateColumn" was not ok');
    }
    const updatedColumn = await response.json();
    return updatedColumn as Column;
  },
  deleteColumn: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error('Response of "deleteColumn" was not ok');
    }
    const deletedColumn = await response.json();
    return deletedColumn as Column;
  },
};

export type ColumnApiType = typeof columnApi;
