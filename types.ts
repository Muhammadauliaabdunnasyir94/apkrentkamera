
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER'
}

export interface PaymentMethod {
  id: string;
  type: 'E-Wallet' | 'Cash' | 'Transfer';
  provider?: string;
  accountName?: string;
  accountNumber?: string;
  isDefault: boolean;
}

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinDate: string;
  phoneNumber?: string;
  addresses?: string[];
  paymentMethods?: PaymentMethod[];
}

export interface Camera {
  id: string;
  name: string;
  category: 'DSLR' | 'Mirrorless' | 'Lensa' | 'Aksesoris';
  pricePerDay: number;
  stock: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  specs: {
    sensor: string;
    video: string;
    burst: string;
    storage: string;
  };
}

export interface Order {
  id: string;
  customerId: string;
  cameraName: string;
  startDate: string;
  endDate: string;
  duration: number;
  totalPrice: number;
  method: 'Pickup' | 'COD';
  paymentMethod: 'Cash' | 'E-Wallet' | 'Transfer';
  status: 'Pending' | 'Rented' | 'Completed' | 'Shipping';
  timestamp: number;
  address?: string;
}

export interface Transaction {
  id: string;
  type: 'Income' | 'Expense';
  title: string;
  amount: number;
  category: string;
  date: string;
}

export interface StockLog {
  id: string;
  cameraId: string;
  cameraName: string;
  type: 'IN' | 'OUT_REPAIR' | 'OUT_SOLD' | 'ADJUST';
  quantity: number;
  note: string;
  timestamp: number;
  adminName: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  lastLogin: string;
}
