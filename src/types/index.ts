// Auth Types
export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  warehouseId?: string;
  warehouseName?: string;
  permissions: string[];
}

export type UserRole = 'admin' | 'warehouse_manager' | 'operator' | 'viewer';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

// Warehouse Types
export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address?: string;
  isActive: boolean;
}

export interface StockItem {
  id: string;
  barcode: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  location?: string;
  warehouseId: string;
  warehouseName?: string;
  lastUpdated?: string;
}

export interface StockSearchParams {
  barcode?: string;
  name?: string;
  warehouseId?: string;
  location?: string;
}

// Counting Types
export interface CountingSession {
  id: string;
  warehouseId: string;
  startedAt: string;
  startedBy: string;
  status: 'active' | 'completed' | 'cancelled';
  items: CountingItem[];
}

export interface CountingItem {
  barcode: string;
  name: string;
  expectedQuantity: number;
  actualQuantity: number;
  difference: number;
  location?: string;
}

export interface CountingRequest {
  barcode: string;
  quantity: number;
  location?: string;
}

// Transfer Types
export interface TransferRequest {
  fromWarehouseId: string;
  toWarehouseId: string;
  items: TransferItem[];
  notes?: string;
}

export interface TransferItem {
  barcode: string;
  quantity: number;
  name?: string;
}

export interface Transfer {
  id: string;
  fromWarehouseId: string;
  fromWarehouseName: string;
  toWarehouseId: string;
  toWarehouseName: string;
  items: TransferItem[];
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt: string;
  completedAt?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Order Types
export type OrderStatus = 'pending' | 'in_progress' | 'shipped' | 'cancelled';

export interface OrderItem {
  barcode: string;
  name: string;
  expectedQuantity: number;
  countedQuantity: number;
  unit: string;
  price: number;
  location?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    code?: string;
    address?: string;
    city?: string;
    phone?: string;
  };
  items: OrderItem[];
  status: OrderStatus;
  createdAt: string;
  expectedShipmentDate?: string;
  shippedAt?: string;
  totalAmount: number;
  warehouseId: string;
  warehouseName?: string;
  notes?: string;
}

export interface OrderShipmentRequest {
  orderId: string;
  countedItems: Array<{
    barcode: string;
    quantity: number;
  }>;
}

// Feature Flags
export interface FeatureFlags {
  [key: string]: boolean;
}

// Environment Config
export interface AppConfig {
  apiUrl: string;
  apiVersion: string;
  appName: string;
  enableOfflineMode: boolean;
  enableDarkMode: boolean;
  features: FeatureFlags;
}
