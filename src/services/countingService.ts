import { apiService } from './api';
import type { CountingSession, CountingRequest, CountingItem } from '@/types';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockCountingService } from './mock/countingService';

const realCountingService = {
  startSession: async (warehouseId: string): Promise<CountingSession> => {
    const response = await apiService.post<CountingSession>('/counting/start', { warehouseId });
    return response.data.data;
  },

  addItem: async (sessionId: string, item: CountingRequest): Promise<CountingItem> => {
    const response = await apiService.post<CountingItem>(`/counting/${sessionId}/items`, item);
    return response.data.data;
  },

  getSession: async (sessionId: string): Promise<CountingSession> => {
    const response = await apiService.get<CountingSession>(`/counting/${sessionId}`);
    return response.data.data;
  },

  completeSession: async (sessionId: string): Promise<CountingSession> => {
    const response = await apiService.post<CountingSession>(`/counting/${sessionId}/complete`);
    return response.data.data;
  },

  cancelSession: async (sessionId: string): Promise<void> => {
    await apiService.post(`/counting/${sessionId}/cancel`);
  },
};

export const countingService = USE_MOCK_DATA ? mockCountingService : realCountingService;
