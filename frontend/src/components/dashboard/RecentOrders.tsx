import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Text,
  Avatar,
  Box,
  HStack,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiPackage, FiUser } from 'react-icons/fi';

type OrderStatus = 'completed' | 'pending' | 'canceled' | 'processing';

const statusColors: Record<OrderStatus, string> = {
  completed: 'green',
  pending: 'orange',
  canceled: 'red',
  processing: 'blue',
};

const RecentOrders = () => {
  // Mock data - replace with actual API call
  const orders = [
    {
      id: 'ORD-001',
      customer: 'John Doe',
      product: 'Fresh Tomatoes',
      date: '2023-05-15',
      amount: 45.99,
      status: 'completed',
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      product: 'Organic Apples',
      date: '2023-05-14',
      amount: 32.50,
      status: 'processing',
    },
    {
      id: 'ORD-003',
      customer: 'Robert Johnson',
      product: 'Organic Milk',
      date: '2023-05-14',
      amount: 28.75,
      status: 'pending',
    },
    {
      id: 'ORD-004',
      customer: 'Emily Davis',
      product: 'Whole Wheat Bread',
      date: '2023-05-13',
      amount: 15.99,
      status: 'completed',
    },
    {
      id: 'ORD-005',
      customer: 'Michael Wilson',
      product: 'Free Range Eggs',
      date: '2023-05-12',
      amount: 12.50,
      status: 'canceled',
    },
  ];

  const textColor = useColorModeValue('gray.600', 'gray.300');

  return (
    <Box overflowX="auto">
      <Table variant="simple" size="sm">
        <Thead>
          <Tr>
            <Th>Order ID</Th>
            <Th>Customer</Th>
            <Th>Product</Th>
            <Th isNumeric>Amount</Th>
            <Th>Status</Th>
            <Th>Date</Th>
          </Tr>
        </Thead>
        <Tbody>
          {orders.map((order) => (
            <Tr key={order.id} _hover={{ bg: useColorModeValue('gray.50', 'gray.800') }}>
              <Td>
                <Text fontWeight="medium">{order.id}</Text>
              </Td>
              <Td>
                <HStack spacing={2}>
                  <Avatar size="xs" icon={<FiUser />} />
                  <Text>{order.customer}</Text>
                </HStack>
              </Td>
              <Td>
                <HStack spacing={2}>
                  <Box color="gray.400">
                    <FiPackage size={16} />
                  </Box>
                  <Text>{order.product}</Text>
                </HStack>
              </Td>
              <Td isNumeric fontWeight="medium">
                ${order.amount.toFixed(2)}
              </Td>
              <Td>
                <Badge
                  colorScheme={statusColors[order.status as OrderStatus]}
                  px={2}
                  py={1}
                  borderRadius="full"
                  textTransform="capitalize"
                  fontSize="xs"
                >
                  {order.status}
                </Badge>
              </Td>
              <Td color={textColor}>
                {new Date(order.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};

export default RecentOrders;
