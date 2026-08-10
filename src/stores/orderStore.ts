import { create } from 'zustand';
import { ProductOrder, ProductRecommendation } from '../types';
import { MOCK_ORDERS, MOCK_RECOMMENDATIONS } from '../data/mockData';

interface OrderState {
  orders: ProductOrder[];
  recommendations: ProductRecommendation[];
  placeOrder: (order: Omit<ProductOrder, 'orderId' | 'date' | 'status'>) => ProductOrder;
  updateOrderStatus: (orderId: string, status: ProductOrder['status']) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: MOCK_ORDERS,
  recommendations: MOCK_RECOMMENDATIONS,
  placeOrder: (orderData) => {
    const newOrder: ProductOrder = {
      ...orderData,
      orderId: `#HC-${Math.floor(8000 + Math.random() * 1000)}`,
      date: 'Today',
      status: 'Processing',
      trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
      estimatedDelivery: '3 Business Days',
    };
    set((state) => ({ orders: [newOrder, ...state.orders] }));
    return newOrder;
  },
  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((o) => (o.orderId === orderId ? { ...o, status } : o)),
    }));
  },
}));
