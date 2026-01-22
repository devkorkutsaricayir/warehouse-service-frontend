import type {
  User,
  Warehouse,
  StockItem,
  CountingSession,
  Transfer,
  LoginRequest,
  Order,
} from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@depo.com',
    fullName: 'Admin Kullanıcı',
    role: 'admin',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    permissions: ['*'],
  },
  {
    id: '2',
    username: 'depo_muduru',
    email: 'mudur@depo.com',
    fullName: 'Depo Müdürü',
    role: 'warehouse_manager',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    permissions: ['stock:read', 'stock:write', 'counting:read', 'counting:write', 'transfer:read', 'transfer:write'],
  },
  {
    id: '3',
    username: 'operator',
    email: 'operator@depo.com',
    fullName: 'Depo Operatörü',
    role: 'operator',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    permissions: ['stock:read', 'counting:write', 'transfer:read'],
  },
  {
    id: '4',
    username: 'viewer',
    email: 'viewer@depo.com',
    fullName: 'Görüntüleyici',
    role: 'viewer',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    permissions: ['stock:read'],
  },
];

// Mock Warehouses
export const mockWarehouses: Warehouse[] = [
  {
    id: 'wh1',
    name: 'Ana Depo',
    code: 'WH001',
    address: 'İstanbul, Türkiye',
    isActive: true,
  },
  {
    id: 'wh2',
    name: 'İkincil Depo',
    code: 'WH002',
    address: 'Ankara, Türkiye',
    isActive: true,
  },
  {
    id: 'wh3',
    name: 'Yedek Depo',
    code: 'WH003',
    address: 'İzmir, Türkiye',
    isActive: true,
  },
];

// Mock Stock Items
export const mockStockItems: StockItem[] = [
  {
    id: 'st1',
    barcode: '8690123456789',
    name: 'Laptop Dell XPS 15',
    description: 'Dell XPS 15 9520 Intel Core i7',
    quantity: 25,
    unit: 'adet',
    location: 'A-01-01',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st2',
    barcode: '8690123456790',
    name: 'Mouse Logitech MX Master 3',
    description: 'Kablosuz Mouse',
    quantity: 150,
    unit: 'adet',
    location: 'A-02-05',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st3',
    barcode: '8690123456791',
    name: 'Klavye Mechanical RGB',
    description: 'Mekanik RGB Klavye',
    quantity: 80,
    unit: 'adet',
    location: 'A-03-10',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st4',
    barcode: '8690123456792',
    name: 'Monitör 27" 4K',
    description: '27 inç 4K UHD Monitör',
    quantity: 45,
    unit: 'adet',
    location: 'B-01-03',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st5',
    barcode: '8690123456793',
    name: 'Webcam HD 1080p',
    description: 'Full HD Webcam',
    quantity: 0,
    unit: 'adet',
    location: 'B-02-07',
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st6',
    barcode: '8690123456794',
    name: 'Hoparlör Bluetooth',
    description: 'Kablosuz Bluetooth Hoparlör',
    quantity: 120,
    unit: 'adet',
    location: 'C-01-02',
    warehouseId: 'wh2',
    warehouseName: 'İkincil Depo',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'st7',
    barcode: '8690123456795',
    name: 'Tablet Stand',
    description: 'Ayarlanabilir Tablet Standı',
    quantity: 60,
    unit: 'adet',
    location: 'C-02-05',
    warehouseId: 'wh2',
    warehouseName: 'İkincil Depo',
    lastUpdated: new Date().toISOString(),
  },
];

// Mock Counting Sessions
export const mockCountingSessions: CountingSession[] = [
  {
    id: 'cs1',
    warehouseId: 'wh1',
    startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    startedBy: 'operator',
    status: 'active',
    items: [
      {
        barcode: '8690123456789',
        name: 'Laptop Dell XPS 15',
        expectedQuantity: 25,
        actualQuantity: 24,
        difference: -1,
        location: 'A-01-01',
      },
      {
        barcode: '8690123456790',
        name: 'Mouse Logitech MX Master 3',
        expectedQuantity: 150,
        actualQuantity: 152,
        difference: 2,
        location: 'A-02-05',
      },
    ],
  },
];

// Mock Transfers
export const mockTransfers: Transfer[] = [
  {
    id: 'tr1',
    fromWarehouseId: 'wh1',
    fromWarehouseName: 'Ana Depo',
    toWarehouseId: 'wh2',
    toWarehouseName: 'İkincil Depo',
    items: [
      {
        barcode: '8690123456789',
        quantity: 5,
        name: 'Laptop Dell XPS 15',
      },
    ],
    status: 'completed',
    createdBy: 'depo_muduru',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'tr2',
    fromWarehouseId: 'wh1',
    fromWarehouseName: 'Ana Depo',
    toWarehouseId: 'wh2',
    toWarehouseName: 'İkincil Depo',
    items: [
      {
        barcode: '8690123456790',
        quantity: 20,
        name: 'Mouse Logitech MX Master 3',
      },
      {
        barcode: '8690123456791',
        quantity: 10,
        name: 'Klavye Mechanical RGB',
      },
    ],
    status: 'in_progress',
    createdBy: 'operator',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];

// Helper: Simulate API delay
export const delay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Helper: Find user by credentials
export const findUserByCredentials = (credentials: LoginRequest): User | null => {
  return (
    mockUsers.find(
      (user) =>
        user.username === credentials.username && credentials.password === '123456'
    ) || null
  );
};

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'ord1',
    orderNumber: 'ORD-2024-001',
    customer: {
      name: 'ABC Teknoloji A.Ş.',
      code: 'CUST-001',
      address: 'Atatürk Cad. No:123',
      city: 'İstanbul',
      phone: '+90 212 123 45 67',
    },
    items: [
      {
        barcode: '8690123456789',
        name: 'Laptop Dell XPS 15',
        expectedQuantity: 5,
        countedQuantity: 0,
        unit: 'adet',
        price: 35000,
        location: 'A-01-01',
      },
      {
        barcode: '8690123456790',
        name: 'Mouse Logitech MX Master 3',
        expectedQuantity: 10,
        countedQuantity: 0,
        unit: 'adet',
        price: 1200,
        location: 'A-02-05',
      },
      {
        barcode: '8690123456791',
        name: 'Klavye Mechanical RGB',
        expectedQuantity: 8,
        countedQuantity: 0,
        unit: 'adet',
        price: 2500,
        location: 'A-03-10',
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    expectedShipmentDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 201000,
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    notes: 'Acil sevkiyat',
  },
  {
    id: 'ord2',
    orderNumber: 'ORD-2024-002',
    customer: {
      name: 'XYZ Bilgisayar Ltd.',
      code: 'CUST-002',
      address: 'Cumhuriyet Bulvarı No:456',
      city: 'Ankara',
      phone: '+90 312 987 65 43',
    },
    items: [
      {
        barcode: '8690123456792',
        name: 'Monitör 27" 4K',
        expectedQuantity: 3,
        countedQuantity: 0,
        unit: 'adet',
        price: 8500,
        location: 'B-01-03',
      },
      {
        barcode: '8690123456790',
        name: 'Mouse Logitech MX Master 3',
        expectedQuantity: 5,
        countedQuantity: 0,
        unit: 'adet',
        price: 1200,
        location: 'A-02-05',
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    expectedShipmentDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 31500,
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
  },
  {
    id: 'ord3',
    orderNumber: 'ORD-2024-003',
    customer: {
      name: 'DEF Elektronik San. Tic.',
      code: 'CUST-003',
      address: 'İnönü Cad. No:789',
      city: 'İzmir',
      phone: '+90 232 555 44 33',
    },
    items: [
      {
        barcode: '8690123456789',
        name: 'Laptop Dell XPS 15',
        expectedQuantity: 2,
        countedQuantity: 0,
        unit: 'adet',
        price: 35000,
        location: 'A-01-01',
      },
      {
        barcode: '8690123456791',
        name: 'Klavye Mechanical RGB',
        expectedQuantity: 4,
        countedQuantity: 0,
        unit: 'adet',
        price: 2500,
        location: 'A-03-10',
      },
      {
        barcode: '8690123456792',
        name: 'Monitör 27" 4K',
        expectedQuantity: 2,
        countedQuantity: 0,
        unit: 'adet',
        price: 8500,
        location: 'B-01-03',
      },
    ],
    status: 'in_progress',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    expectedShipmentDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 92000,
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
    notes: 'Kısmi sayım yapıldı',
  },
  {
    id: 'ord4',
    orderNumber: 'ORD-2024-004',
    customer: {
      name: 'GHI Bilişim Hizmetleri',
      code: 'CUST-004',
      address: 'Kordon Boyu No:321',
      city: 'İzmir',
      phone: '+90 232 111 22 33',
    },
    items: [
      {
        barcode: '8690123456790',
        name: 'Mouse Logitech MX Master 3',
        expectedQuantity: 20,
        countedQuantity: 0,
        unit: 'adet',
        price: 1200,
        location: 'A-02-05',
      },
      {
        barcode: '8690123456791',
        name: 'Klavye Mechanical RGB',
        expectedQuantity: 15,
        countedQuantity: 0,
        unit: 'adet',
        price: 2500,
        location: 'A-03-10',
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    expectedShipmentDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 61500,
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
  },
  {
    id: 'ord5',
    orderNumber: 'ORD-2024-005',
    customer: {
      name: 'JKL Teknoloji Çözümleri',
      code: 'CUST-005',
      address: 'Bağdat Caddesi No:654',
      city: 'İstanbul',
      phone: '+90 216 444 55 66',
    },
    items: [
      {
        barcode: '8690123456789',
        name: 'Laptop Dell XPS 15',
        expectedQuantity: 1,
        countedQuantity: 0,
        unit: 'adet',
        price: 35000,
        location: 'A-01-01',
      },
      {
        barcode: '8690123456792',
        name: 'Monitör 27" 4K',
        expectedQuantity: 1,
        countedQuantity: 0,
        unit: 'adet',
        price: 8500,
        location: 'B-01-03',
      },
      {
        barcode: '8690123456790',
        name: 'Mouse Logitech MX Master 3',
        expectedQuantity: 2,
        countedQuantity: 0,
        unit: 'adet',
        price: 1200,
        location: 'A-02-05',
      },
      {
        barcode: '8690123456791',
        name: 'Klavye Mechanical RGB',
        expectedQuantity: 1,
        countedQuantity: 0,
        unit: 'adet',
        price: 2500,
        location: 'A-03-10',
      },
    ],
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    expectedShipmentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    totalAmount: 48200,
    warehouseId: 'wh1',
    warehouseName: 'Ana Depo',
  },
];

// Helper: Generate token
export const generateToken = (): string => {
  return `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
