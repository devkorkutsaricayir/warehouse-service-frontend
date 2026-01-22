import type { CountingSession, CountingRequest, CountingItem } from '@/types';
import { mockStockItems, mockCountingSessions, delay } from './data';

let activeSessions: CountingSession[] = [...mockCountingSessions];
let sessionCounter = 2;

export const mockCountingService = {
  startSession: async (warehouseId: string): Promise<CountingSession> => {
    await delay(500);

    const newSession: CountingSession = {
      id: `cs${sessionCounter++}`,
      warehouseId,
      startedAt: new Date().toISOString(),
      startedBy: 'current_user', // Gerçek uygulamada auth'dan alınır
      status: 'active',
      items: [],
    };

    activeSessions.push(newSession);
    return newSession;
  },

  addItem: async (sessionId: string, item: CountingRequest): Promise<CountingItem> => {
    await delay(400);

    const session = activeSessions.find((s) => s.id === sessionId);
    if (!session) {
      throw {
        message: 'Sayım oturumu bulunamadı',
        statusCode: 404,
      };
    }

    // Stok bilgisini bul
    const stockItem = mockStockItems.find((s) => s.barcode === item.barcode);
    if (!stockItem) {
      throw {
        message: `Barkod bulunamadı: ${item.barcode}`,
        statusCode: 404,
      };
    }

    const countingItem: CountingItem = {
      barcode: item.barcode,
      name: stockItem.name,
      expectedQuantity: stockItem.quantity,
      actualQuantity: item.quantity,
      difference: item.quantity - stockItem.quantity,
      location: item.location || stockItem.location,
    };

    // Mevcut item varsa güncelle, yoksa ekle
    const existingIndex = session.items.findIndex((i) => i.barcode === item.barcode);
    if (existingIndex >= 0) {
      session.items[existingIndex] = countingItem;
    } else {
      session.items.push(countingItem);
    }

    return countingItem;
  },

  getSession: async (sessionId: string): Promise<CountingSession> => {
    await delay(300);

    const session = activeSessions.find((s) => s.id === sessionId);
    if (!session) {
      throw {
        message: 'Sayım oturumu bulunamadı',
        statusCode: 404,
      };
    }

    return session;
  },

  completeSession: async (sessionId: string): Promise<CountingSession> => {
    await delay(600);

    const session = activeSessions.find((s) => s.id === sessionId);
    if (!session) {
      throw {
        message: 'Sayım oturumu bulunamadı',
        statusCode: 404,
      };
    }

    session.status = 'completed';
    return session;
  },

  cancelSession: async (sessionId: string): Promise<void> => {
    await delay(300);

    const sessionIndex = activeSessions.findIndex((s) => s.id === sessionId);
    if (sessionIndex >= 0) {
      activeSessions[sessionIndex].status = 'cancelled';
    }
  },
};
