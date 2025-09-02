import { Box, Button, Heading, Text, useColorModeValue } from '@chakra-ui/react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

const ErrorFallback = ({ error, resetErrorBoundary }: ErrorFallbackProps) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('red.200', 'red.900');
  
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minH="100vh"
      p={4}
      textAlign="center"
      bg={bgColor}
    >
      <Box
        p={8}
        maxW="md"
        borderWidth="1px"
        borderRadius="lg"
        borderColor={borderColor}
        boxShadow="lg"
      >
        <Box color="red.500" fontSize="4xl" mb={4}>
          <FiAlertTriangle />
        </Box>
        
        <Heading as="h1" size="lg" mb={4} color="red.500">
          Something went wrong
        </Heading>
        
        <Text color="gray.600" mb={6}>
          {error.message || 'An unexpected error occurred. Please try again.'}
        </Text>
        
        <Button
          leftIcon={<FiRefreshCw />}
          colorScheme="red"
          variant="outline"
          onClick={resetErrorBoundary}
          size="lg"
        >
          Try Again
        </Button>
        
        <Text mt={4} fontSize="sm" color="gray.500">
          If the problem persists, please contact support.
        </Text>
      </Box>
    </Box>
  );
};

export default ErrorFallback;
