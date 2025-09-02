import { Box, Button, Container, Heading, Text, VStack, useColorModeValue } from '@chakra-ui/react';
import { FiHome, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  const bgGradient = useColorModeValue(
    'linear(to-b, blue.50, white)',
    'linear(to-b, blue.900, gray.900)'
  );

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      bg={bgGradient}
      py={20}
    >
      <Container maxW="container.md">
        <VStack spacing={8} textAlign="center">
          <Box>
            <Text
              fontSize={{ base: '6xl', md: '8xl' }}
              fontWeight="extrabold"
              bgGradient="linear(to-r, blue.500, purple.500)"
              bgClip="text"
              lineHeight="1"
            >
              404
            </Text>
            <Heading as="h1" size="xl" mt={4} mb={2}>
              Page Not Found
            </Heading>
            <Text fontSize="lg" color={useColorModeValue('gray.600', 'gray.300')} maxW="md" mx="auto">
              Oops! The page you're looking for doesn't exist or has been moved.
            </Text>
          </Box>
          
          <VStack spacing={4} w="full" maxW="sm">
            <Button
              leftIcon={<FiHome />}
              colorScheme="blue"
              size="lg"
              w="full"
              onClick={() => navigate('/')}
            >
              Go to Homepage
            </Button>
            <Button
              leftIcon={<FiArrowLeft />}
              variant="outline"
              size="lg"
              w="full"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </VStack>
          
          <Text fontSize="sm" color={useColorModeValue('gray.500', 'gray.400')} mt={8}>
            Need help? Contact our support team.
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default NotFound;
