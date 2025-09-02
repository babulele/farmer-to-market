import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  Badge,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Text,
  Avatar,
  useDisclosure,
  IconButton,
} from '@chakra-ui/react';
import { FiSearch, FiFilter, FiMoreVertical, FiTruck, FiCheck, FiX } from 'react-icons/fi';

// Mock data - replace with API call
const mockOrders = [
  {
    id: 'ORD-001',
    customer: 'Alice Johnson',
    items: 3,
    total: 4500,
    status: 'pending',
    date: '2023-09-01T10:30:00',
    payment: 'Paid',
  },
  {
    id: 'ORD-002',
    customer: 'Bob Williams',
    items: 5,
    total: 7200,
    status: 'processing',
    date: '2023-09-02T14:45:00',
    payment: 'Pending',
  },
  {
    id: 'ORD-003',
    customer: 'Carol Davis',
    items: 2,
    total: 3200,
    status: 'shipped',
    date: '2023-08-31T09:15:00',
    payment: 'Paid',
  },
  {
    id: 'ORD-004',
    customer: 'David Brown',
    items: 7,
    total: 12500,
    status: 'delivered',
    date: '2023-08-30T16:20:00',
    payment: 'Paid',
  },
  {
    id: 'ORD-005',
    customer: 'Eve Wilson',
    items: 1,
    total: 800,
    status: 'cancelled',
    date: '2023-08-29T11:10:00',
    payment: 'Refunded',
  },
];

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cardBg = useColorModeValue('white', 'gray.700');

  // Filter orders
  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesPayment = paymentFilter === 'all' || 
      order.payment.toLowerCase() === paymentFilter.toLowerCase();
    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get status color scheme
  const getStatusColorScheme = (status: string) => {
    switch (status) {
      case 'pending':
        return 'yellow';
      case 'processing':
        return 'blue';
      case 'shipped':
        return 'purple';
      case 'delivered':
        return 'green';
      case 'cancelled':
        return 'red';
      default:
        return 'gray';
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'shipped':
        return <FiTruck />;
      case 'delivered':
        return <FiCheck />;
      case 'cancelled':
        return <FiX />;
      default:
        return null;
    }
  };

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Orders</Heading>
        <Button leftIcon={<FiFilter />} variant="outline">
          Export
        </Button>
      </Flex>

      {/* Filters */}
      <Box bg={cardBg} p={4} borderRadius="lg" boxShadow="sm" mb={6}>
        <Flex gap={4} flexWrap="wrap">
          <InputGroup maxW="md">
            <InputLeftElement pointerEvents="none">
              <FiSearch color="gray.300" />
            </InputLeftElement>
            <Input
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          
          <Select
            placeholder="Status"
            maxW="200px"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </Select>
          
          <Select
            placeholder="Payment"
            maxW="200px"
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
            <option value="failed">Failed</option>
          </Select>
        </Flex>
      </Box>

      {/* Orders Table */}
      <Box bg={cardBg} p={4} borderRadius="lg" boxShadow="sm">
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Order ID</Th>
                <Th>Customer</Th>
                <Th>Items</Th>
                <Th isNumeric>Total</Th>
                <Th>Date</Th>
                <Th>Payment</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredOrders.length === 0 ? (
                <Tr>
                  <Td colSpan={8} textAlign="center">
                    No orders found
                  </Td>
                </Tr>
              ) : (
                filteredOrders.map((order) => (
                  <Tr key={order.id}>
                    <Td fontWeight="medium">{order.id}</Td>
                    <Td>
                      <Flex align="center">
                        <Avatar
                          name={order.customer}
                          size="sm"
                          mr={2}
                          bg="blue.500"
                          color="white"
                        />
                        <Text>{order.customer}</Text>
                      </Flex>
                    </Td>
                    <Td>{order.items} items</Td>
                    <Td isNumeric fontWeight="bold">
                      {formatCurrency(order.total)}
                    </Td>
                    <Td>{formatDate(order.date)}</Td>
                    <Td>
                      <Badge
                        colorScheme={
                          order.payment.toLowerCase() === 'paid' 
                            ? 'green' 
                            : order.payment.toLowerCase() === 'pending'
                            ? 'yellow'
                            : 'red'
                        }
                        variant="subtle"
                      >
                        {order.payment}
                      </Badge>
                    </Td>
                    <Td>
                      <Badge
                        colorScheme={getStatusColorScheme(order.status)}
                        variant="subtle"
                        display="flex"
                        alignItems="center"
                        gap={1}
                        textTransform="capitalize"
                      >
                        {getStatusIcon(order.status)}
                        {order.status}
                      </Badge>
                    </Td>
                    <Td>
                      <Menu>
                        <MenuButton
                          as={IconButton}
                          aria-label="Actions"
                          icon={<FiMoreVertical />}
                          variant="ghost"
                          size="sm"
                        />
                        <MenuList>
                          <MenuItem>View Details</MenuItem>
                          <MenuItem>Update Status</MenuItem>
                          <MenuItem color="red.500">Cancel Order</MenuItem>
                        </MenuList>
                      </Menu>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </Box>
      </Box>
    </Box>
  );
};

export default Orders;
