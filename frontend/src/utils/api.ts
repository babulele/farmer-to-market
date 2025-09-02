import { AxiosResponse } from 'axios';
import { useToast } from '@chakra-ui/react';

/**
 * Handles API errors consistently across the application
 */
export const handleApiError = (error: any, defaultMessage = 'An error occurred'): string => {
  console.error('API Error:', error);
  
  let errorMessage = defaultMessage;
  
  if (error?.response?.data?.message) {
    errorMessage = error.response.data.message;
  } else if (error?.message) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  }
  
  return errorMessage;
};

/**
 * Extracts data from an Axios response or throws an error
 */
export const extractData = <T>(response: AxiosResponse<T>): T => {
  return response.data;
};

/**
 * A hook that provides API utilities with toast notifications
 */
export const useApi = () => {
  const toast = useToast();
  
  const showError = (message: string, title = 'Error') => {
    toast({
      title,
      description: message,
      status: 'error',
      duration: 5000,
      isClosable: true,
      position: 'top-right',
    });
  };
  
  const showSuccess = (message: string, title = 'Success') => {
    toast({
      title,
      description: message,
      status: 'success',
      duration: 3000,
      isClosable: true,
      position: 'top-right',
    });
  };
  
  const handleApiRequest = async <T>(
    request: () => Promise<AxiosResponse<T>>,
    options: {
      successMessage?: string;
      errorMessage?: string;
      onSuccess?: (data: T) => void;
      onError?: (error: any) => void;
    } = {}
  ): Promise<T | null> => {
    try {
      const response = await request();
      const data = extractData(response);
      
      if (options.successMessage) {
        showSuccess(options.successMessage);
      }
      
      if (options.onSuccess) {
        options.onSuccess(data);
      }
      
      return data;
    } catch (error) {
      const errorMessage = handleApiError(error, options.errorMessage);
      showError(errorMessage);
      
      if (options.onError) {
        options.onError(error);
      }
      
      return null;
    }
  };
  
  return {
    showError,
    showSuccess,
    handleApiRequest,
    handleApiError,
  };
};

/**
 * Creates query/mutation keys for React Query
 */
export const queryKeys = {
  auth: {
    currentUser: ['currentUser'],
  },
  users: {
    all: ['users'],
    lists: () => [...queryKeys.users.all, 'list'],
    list: (filters: any) => [...queryKeys.users.lists(), { filters }],
    details: () => [...queryKeys.users.all, 'detail'],
    detail: (id: string) => [...queryKeys.users.details(), id],
  },
  products: {
    all: ['products'],
    lists: () => [...queryKeys.products.all, 'list'],
    list: (filters: any) => [...queryKeys.products.lists(), { filters }],
    details: () => [...queryKeys.products.all, 'detail'],
    detail: (id: string) => [...queryKeys.products.details(), id],
    categories: ['products', 'categories'],
  },
  orders: {
    all: ['orders'],
    lists: () => [...queryKeys.orders.all, 'list'],
    list: (filters: any) => [...queryKeys.orders.lists(), { filters }],
    details: () => [...queryKeys.orders.all, 'detail'],
    detail: (id: string) => [...queryKeys.orders.details(), id],
    statuses: ['orders', 'statuses'],
  },
  reports: {
    sales: ['reports', 'sales'],
    productPerformance: ['reports', 'product-performance'],
    categoryDistribution: ['reports', 'category-distribution'],
    revenueByCategory: ['reports', 'revenue-by-category'],
    topCustomers: ['reports', 'top-customers'],
    salesTrends: ['reports', 'sales-trends'],
    inventory: ['reports', 'inventory'],
  },
};
