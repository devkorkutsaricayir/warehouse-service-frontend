import type { Warehouse } from '@/types';
import { mockWarehouses, delay } from './data';

export const mockWarehouseService = {
  list: async (): Promise<Warehouse[]> => {
    await delay(400);
    return mockWarehouses;
  },

  getById: async (id: string): Promise<Warehouse> => {
    await delay(300);

    const warehouse = mockWarehouses.find((w) => w.id === id);
    if (!warehouse) {
      throw {
        message: 'Depo bulunamadı',
        statusCode: 404,
      };
    }

    return warehouse;
  },
};
