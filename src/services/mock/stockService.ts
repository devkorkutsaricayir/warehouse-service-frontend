import type { StockItem, StockSearchParams, PaginatedResponse } from '@/types';
import { mockStockItems, delay } from './data';

export const mockStockService = {
  search: async (params: StockSearchParams): Promise<StockItem[]> => {
    await delay(600);

    let results = [...mockStockItems];

    // Barcode filter
    if (params.barcode) {
      results = results.filter((item) =>
        item.barcode.toLowerCase().includes(params.barcode!.toLowerCase())
      );
    }

    // Name filter
    if (params.name) {
      results = results.filter((item) =>
        item.name.toLowerCase().includes(params.name!.toLowerCase())
      );
    }

    // Warehouse filter
    if (params.warehouseId) {
      results = results.filter((item) => item.warehouseId === params.warehouseId);
    }

    // Location filter
    if (params.location) {
      results = results.filter((item) =>
        item.location?.toLowerCase().includes(params.location!.toLowerCase())
      );
    }

    return results;
  },

  getByBarcode: async (barcode: string, warehouseId?: string): Promise<StockItem> => {
    await delay(500);

    let item = mockStockItems.find((item) => item.barcode === barcode);

    if (!item) {
      throw {
        message: `Barkod bulunamadı: ${barcode}`,
        statusCode: 404,
      };
    }

    if (warehouseId && item.warehouseId !== warehouseId) {
      throw {
        message: `Bu ürün seçilen depoda bulunmuyor`,
        statusCode: 404,
      };
    }

    return item;
  },

  getById: async (id: string): Promise<StockItem> => {
    await delay(400);

    const item = mockStockItems.find((item) => item.id === id);
    if (!item) {
      throw {
        message: 'Stok bulunamadı',
        statusCode: 404,
      };
    }

    return item;
  },

  list: async (
    page: number = 1,
    pageSize: number = 50,
    warehouseId?: string
  ): Promise<PaginatedResponse<StockItem>> => {
    await delay(500);

    let items = [...mockStockItems];

    if (warehouseId) {
      items = items.filter((item) => item.warehouseId === warehouseId);
    }

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedItems = items.slice(start, end);

    return {
      data: paginatedItems,
      total: items.length,
      page,
      pageSize,
      totalPages: Math.ceil(items.length / pageSize),
    };
  },
};
