import { apiService } from './api';
import type { Order, OrderShipmentRequest } from '@/types';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockOrderService } from './mock/orderService';

const realOrderService = {
  listPendingOrders: async (): Promise<Order[]> => {
    const response = await apiService.get<Order[]>('/orders/pending');
    return response.data.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await apiService.get<Order>(`/orders/${id}`);
    return response.data.data;
  },

  startShipment: async (orderId: string): Promise<Order> => {
    const response = await apiService.post<Order>(`/orders/${orderId}/shipment/start`);
    return response.data.data;
  },

  addCountedItem: async (
    orderId: string,
    item: { barcode: string; quantity: number }
  ): Promise<Order> => {
    const response = await apiService.post<Order>(`/orders/${orderId}/shipment/items`, item);
    return response.data.data;
  },

  completeShipment: async (orderId: string): Promise<Order> => {
    const response = await apiService.post<Order>(`/orders/${orderId}/shipment/complete`);
    return response.data.data;
  },
};

export const orderService = USE_MOCK_DATA ? mockOrderService : realOrderService;
