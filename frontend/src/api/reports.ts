import apiClient from './apiClient';

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface SalesReportData {
  date: string;
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
}

export interface ProductPerformanceData {
  productId: string;
  productName: string;
  category: string;
  unitsSold: number;
  revenue: number;
  profit: number;
}

export interface CategoryDistributionData {
  category: string;
  count: number;
  percentage: number;
}

export interface RevenueByCategoryData {
  category: string;
  revenue: number;
  percentage: number;
}

export interface TopCustomersData {
  customerId: string;
  customerName: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
}

export const getSalesReport = async (dateRange: DateRange): Promise<SalesReportData[]> => {
  const response = await apiClient.get<SalesReportData[]>('/reports/sales', { params: dateRange });
  return response.data;
};

export const getProductPerformance = async (dateRange: DateRange): Promise<ProductPerformanceData[]> => {
  const response = await apiClient.get<ProductPerformanceData[]>('/reports/products/performance', { params: dateRange });
  return response.data;
};

export const getCategoryDistribution = async (): Promise<CategoryDistributionData[]> => {
  const response = await apiClient.get<CategoryDistributionData[]>('/reports/categories/distribution');
  return response.data;
};

export const getRevenueByCategory = async (dateRange: DateRange): Promise<RevenueByCategoryData[]> => {
  const response = await apiClient.get<RevenueByCategoryData[]>('/reports/categories/revenue', { params: dateRange });
  return response.data;
};

export const getTopCustomers = async (limit: number = 10, dateRange?: DateRange): Promise<TopCustomersData[]> => {
  const response = await apiClient.get<TopCustomersData[]>('/reports/customers/top', { 
    params: { limit, ...dateRange } 
  });
  return response.data;
};

export const getSalesTrends = async (period: 'daily' | 'weekly' | 'monthly' = 'monthly'): Promise<SalesReportData[]> => {
  const response = await apiClient.get<SalesReportData[]>('/reports/sales/trends', { 
    params: { period } 
  });
  return response.data;
};

export const getInventoryReport = async (): Promise<{
  totalProducts: number;
  outOfStock: number;
  lowStock: number;
  categories: number;
  totalValue: number;
}> => {
  const response = await apiClient.get('/reports/inventory');
  return response.data;
};
