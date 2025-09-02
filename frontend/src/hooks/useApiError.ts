import { useCallback } from 'react';
import { useToast } from '@chakra-ui/react';

export const useApiError = () => {
  const toast = useToast();

  const handleError = useCallback((error: unknown, defaultMessage = 'An error occurred') => {
    console.error('API Error:', error);
    
    let errorMessage = defaultMessage;
    
    if (error instanceof Error) {
      errorMessage = error.message || defaultMessage;
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else if (error && typeof error === 'object' && 'message' in error) {
      errorMessage = String(error.message);
    }
    
    toast({
      title: 'Error',
      description: errorMessage,
      status: 'error',
      duration: 5000,
      isClosable: true,
      position: 'top-right',
    });
    
    return errorMessage;
  }, [toast]);

  return { handleError };
};

export default useApiError;
