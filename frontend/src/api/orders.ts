import apiClient from './apiClient';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderData {
  customerId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  notes?: string;
}

export interface UpdateOrderStatusData {
  status: Order['status'];
  notes?: string;
}

export interface OrderFilterParams {
  search?: string;
  status?: string;
  paymentStatus?: string;
  customerId?: string;
  startDate?: string;
  endDate?: string;
  minTotal?: number;
  maxTotal?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const getOrders = async (params: OrderFilterParams = {}): Promise<PaginatedResponse<Order>> => {
  const response = await apiClient.get<PaginatedResponse<Order>>('/orders', { params });
  return response.data;
};

export const getOrderById = async (id: string): Promise<Order> => {
  const response = await apiClient.get<Order>(`/orders/${id}`);
  return response.data;
};

export const createOrder = async (orderData: CreateOrderData): Promise<Order> => {
  const response = await apiClient.post<Order>('/orders', orderData);
  return response.data;
};

export const updateOrderStatus = async (id: string, statusData: UpdateOrderStatusData): Promise<Order> => {
  const response = await apiClient.patch<Order>(`/orders/${id}/status`, statusData);
  return response.data;
};

export const cancelOrder = async (id: string, reason?: string): Promise<Order> => {
  const response = await apiClient.post<Order>(`/orders/${id}/cancel`, { reason });
  return response.data;
};

export const getOrderStatuses = (): string[] => {
  return ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
};

export const getPaymentStatuses = (): string[] => {
  return ['pending', 'paid', 'failed', 'refunded'];
};
