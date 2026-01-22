import type { Order, OrderShipmentRequest } from '@/types';
import { mockOrders, delay } from './data';

let orders: Order[] = [...mockOrders];

export const mockOrderService = {
  listPendingOrders: async (): Promise<Order[]> => {
    await delay(600);

    // Sadece pending ve in_progress siparişleri döndür
    return orders.filter((order) => order.status === 'pending' || order.status === 'in_progress');
  },

  getOrderById: async (id: string): Promise<Order> => {
    await delay(400);

    const order = orders.find((o) => o.id === id);
    if (!order) {
      throw {
        message: 'Sipariş bulunamadı',
        statusCode: 404,
      };
    }

    return order;
  },

  startShipment: async (orderId: string): Promise<Order> => {
    await delay(500);

    const order = orders.find((o) => o.id === orderId);
    if (!order) {
      throw {
        message: 'Sipariş bulunamadı',
        statusCode: 404,
      };
    }

    if (order.status === 'shipped') {
      throw {
        message: 'Bu sipariş zaten sevk edilmiş',
        statusCode: 400,
      };
    }

    order.status = 'in_progress';
    return order;
  },

  addCountedItem: async (
    orderId: string,
    item: { barcode: string; quantity: number }
  ): Promise<Order> => {
    await delay(400);

    const order = orders.find((o) => o.id === orderId);
    if (!order) {
      throw {
        message: 'Sipariş bulunamadı',
        statusCode: 404,
      };
    }

    // Siparişte bu barkod var mı kontrol et
    const orderItem = order.items.find((i) => i.barcode === item.barcode);
    if (!orderItem) {
      throw {
        message: `Bu ürün siparişte bulunmuyor: ${item.barcode}`,
        statusCode: 400,
      };
    }

    // Sayılan miktarı güncelle
    orderItem.countedQuantity = item.quantity;

    return order;
  },

  completeShipment: async (orderId: string): Promise<Order> => {
    await delay(800);

    const order = orders.find((o) => o.id === orderId);
    if (!order) {
      throw {
        message: 'Sipariş bulunamadı',
        statusCode: 404,
      };
    }

    // Tüm ürünler sayılmış mı kontrol et
    const allCounted = order.items.every((item) => item.countedQuantity > 0);
    if (!allCounted) {
      throw {
        message: 'Tüm ürünler sayılmadan sevk işlemi tamamlanamaz',
        statusCode: 400,
      };
    }

    order.status = 'shipped';
    order.shippedAt = new Date().toISOString();

    return order;
  },
};
