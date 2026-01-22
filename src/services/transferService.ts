import { apiService } from './api';
import type { Transfer, TransferRequest, PaginatedResponse } from '@/types';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockTransferService } from './mock/transferService';

const realTransferService = {
  create: async (request: TransferRequest): Promise<Transfer> => {
    const response = await apiService.post<Transfer>('/transfer', request);
    return response.data.data;
  },

  getById: async (id: string): Promise<Transfer> => {
    const response = await apiService.get<Transfer>(`/transfer/${id}`);
    return response.data.data;
  },

  list: async (page: number = 1, pageSize: number = 50): Promise<PaginatedResponse<Transfer>> => {
    const response = await apiService.get<PaginatedResponse<Transfer>>('/transfer', {
      params: { page, pageSize },
    });
    return response.data.data;
  },

  updateStatus: async (id: string, status: Transfer['status']): Promise<Transfer> => {
    const response = await apiService.patch<Transfer>(`/transfer/${id}/status`, { status });
    return response.data.data;
  },
};

export const transferService = USE_MOCK_DATA ? mockTransferService : realTransferService;
