import { apiService } from './api';
import type { StockItem, StockSearchParams, PaginatedResponse } from '@/types';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockStockService } from './mock/stockService';

const realStockService = {
  search: async (params: StockSearchParams): Promise<StockItem[]> => {
    const response = await apiService.get<StockItem[]>('/stock/search', { params });
    return response.data.data;
  },

  getByBarcode: async (barcode: string, warehouseId?: string): Promise<StockItem> => {
    const params = warehouseId ? { warehouseId } : {};
    const response = await apiService.get<StockItem>(`/stock/barcode/${barcode}`, { params });
    return response.data.data;
  },

  getById: async (id: string): Promise<StockItem> => {
    const response = await apiService.get<StockItem>(`/stock/${id}`);
    return response.data.data;
  },

  list: async (
    page: number = 1,
    pageSize: number = 50,
    warehouseId?: string
  ): Promise<PaginatedResponse<StockItem>> => {
    const params: Record<string, unknown> = { page, pageSize };
    if (warehouseId) params.warehouseId = warehouseId;

    const response = await apiService.get<PaginatedResponse<StockItem>>('/stock', { params });
    return response.data.data;
  },
};

export const stockService = USE_MOCK_DATA ? mockStockService : realStockService;
