export type OrderStatus = 'pending_payment' | 'ready_for_pickup' | 'completed' | 'cancelled' | 'refunding';

export interface Meal {
  id: string;
  name: string;
  image: string;
  description: string;
  currentPrice: number;
  originalPrice: number;
  stock: number;
  sales: number;
}

export interface Merchant {
  id: string;
  name: string;
  coverImage: string;
  logo: string;
  rating: number;
  monthlySales: number;
  distance: number; // in meters
  verified: boolean;
  location: { lat: number; lng: number };
  address: string;
  phone: string;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
  announcement?: string;
  category: string;
  meals: Meal[];
  avgPrice: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  merchant: Merchant;
  meals: { meal: Meal; quantity: number }[];
  totalAmount: number;
  discountAmount: number;
  createTime: string;
  pickupTime?: string;
  voucherCode?: string;
  cancelReason?: string;
  pickupCode?: string; // Added for pickup verification
}

export interface User {
  id: string;
  avatar: string;
  nickname: string;
  phone: string;
  balance: number;
  points: number;
}

export interface Review {
  id: string;
  userId: string;
  userAvatar: string;
  userName: string;
  merchantId: string;
  orderId: string;
  rating: number;
  tags: string[];
  content: string;
  images?: string[];
  time: string;
  likes: number;
  isLiked: boolean;
  merchantReply?: string;
}

export interface Coupon {
  id: string;
  name: string;
  type: 'amount' | 'discount';
  value: number;
  minOrder: number;
  merchantId?: string;
  startDate: string;
  endDate: string;
  status: 'available' | 'claimed' | 'used' | 'expired';
}

export interface Notification {
  id: string;
  type: 'order' | 'system' | 'activity';
  title: string;
  content: string;
  time: string;
  status: 'unread' | 'read';
  image?: string;
  action?: { text: string; link: string };
}
