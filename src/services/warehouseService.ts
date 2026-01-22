import { apiService } from './api';
import type { Warehouse } from '@/types';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockWarehouseService } from './mock/warehouseService';

const realWarehouseService = {
  list: async (): Promise<Warehouse[]> => {
    const response = await apiService.get<Warehouse[]>('/warehouse');
    return response.data.data;
  },

  getById: async (id: string): Promise<Warehouse> => {
    const response = await apiService.get<Warehouse>(`/warehouse/${id}`);
    return response.data.data;
  },
};

export const warehouseService = USE_MOCK_DATA ? mockWarehouseService : realWarehouseService;
