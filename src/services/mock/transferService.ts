import type { Transfer, TransferRequest, PaginatedResponse } from '@/types';
import { mockTransfers, mockWarehouses, delay } from './data';

let transfers: Transfer[] = [...mockTransfers];
let transferCounter = 3;

export const mockTransferService = {
  create: async (request: TransferRequest): Promise<Transfer> => {
    await delay(800);

    const fromWarehouse = mockWarehouses.find((w) => w.id === request.fromWarehouseId);
    const toWarehouse = mockWarehouses.find((w) => w.id === request.toWarehouseId);

    if (!fromWarehouse || !toWarehouse) {
      throw {
        message: 'Depo bulunamadı',
        statusCode: 404,
      };
    }

    const newTransfer: Transfer = {
      id: `tr${transferCounter++}`,
      fromWarehouseId: request.fromWarehouseId,
      fromWarehouseName: fromWarehouse.name,
      toWarehouseId: request.toWarehouseId,
      toWarehouseName: toWarehouse.name,
      items: request.items,
      status: 'pending',
      createdBy: 'current_user', // Gerçek uygulamada auth'dan alınır
      createdAt: new Date().toISOString(),
    };

    transfers.push(newTransfer);
    return newTransfer;
  },

  getById: async (id: string): Promise<Transfer> => {
    await delay(400);

    const transfer = transfers.find((t) => t.id === id);
    if (!transfer) {
      throw {
        message: 'Transfer bulunamadı',
        statusCode: 404,
      };
    }

    return transfer;
  },

  list: async (page: number = 1, pageSize: number = 50): Promise<PaginatedResponse<Transfer>> => {
    await delay(500);

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedTransfers = transfers.slice(start, end);

    return {
      data: paginatedTransfers,
      total: transfers.length,
      page,
      pageSize,
      totalPages: Math.ceil(transfers.length / pageSize),
    };
  },

  updateStatus: async (id: string, status: Transfer['status']): Promise<Transfer> => {
    await delay(400);

    const transfer = transfers.find((t) => t.id === id);
    if (!transfer) {
      throw {
        message: 'Transfer bulunamadı',
        statusCode: 404,
      };
    }

    transfer.status = status;
    if (status === 'completed') {
      transfer.completedAt = new Date().toISOString();
    }

    return transfer;
  },
};
