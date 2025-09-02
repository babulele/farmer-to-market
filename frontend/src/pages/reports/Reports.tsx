import { useState } from 'react';
import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Select,
  Text,
  useColorModeValue,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Badge,
} from '@chakra-ui/react';
import { FiDownload, FiFilter, FiDollarSign, FiShoppingBag, FiUsers, FiTrendingUp } from 'react-icons/fi';
import dynamic from 'next/dynamic';

// Dynamic imports for charts with SSR disabled
const SalesChart = dynamic(
  () => import('../../components/dashboard/SalesChart'),
  { ssr: false }
);

const ProductCategories = dynamic(
  () => import('../../components/dashboard/ProductCategories'),
  { ssr: false }
);

// Mock data - replace with API calls
const mockStats = {
  totalRevenue: 124567,
  totalOrders: 324,
  totalProducts: 856,
  totalCustomers: 1245,
  revenueChange: 15.4,
  ordersChange: 8.7,
  productsChange: 5.2,
  customersChange: 12.3,
};

const Reports = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [reportType, setReportType] = useState('sales');
  const cardBg = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Get change indicator
  const renderChangeIndicator = (value: number) => (
    <StatHelpText>
      <StatArrow type={value >= 0 ? 'increase' : 'decrease'} />
      {Math.abs(value)}%
    </StatHelpText>
  );

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Reports & Analytics</Heading>
        <Flex gap={3}>
          <Select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            maxW="200px"
            leftIcon={<FiFilter />}
          >
            <option value="week">Last 7 days</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
            <option value="custom">Custom Range</option>
          </Select>
          <Button leftIcon={<FiDownload />} variant="outline">
            Export
          </Button>
        </Flex>
      </Flex>

      {/* Summary Cards */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6} mb={6}>
        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Revenue</StatLabel>
              <StatNumber fontSize="2xl">{formatCurrency(mockStats.totalRevenue)}</StatNumber>
              {renderChangeIndicator(mockStats.revenueChange)}
            </Stat>
          </CardBody>
          <CardFooter pt={0}>
            <Badge colorScheme="green" p={1} borderRadius="md">
              <Icon as={FiDollarSign} mr={1} /> Revenue
            </Badge>
          </CardFooter>
        </Card>

        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Orders</StatLabel>
              <StatNumber fontSize="2xl">{mockStats.totalOrders}</StatNumber>
              {renderChangeIndicator(mockStats.ordersChange)}
            </Stat>
          </CardBody>
          <CardFooter pt={0}>
            <Badge colorScheme="blue" p={1} borderRadius="md">
              <Icon as={FiShoppingBag} mr={1} /> Orders
            </Badge>
          </CardFooter>
        </Card>

        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Products</StatLabel>
              <StatNumber fontSize="2xl">{mockStats.totalProducts}</StatNumber>
              {renderChangeIndicator(mockStats.productsChange)}
            </Stat>
          </CardBody>
          <CardFooter pt={0}>
            <Badge colorScheme="purple" p={1} borderRadius="md">
              <Icon as={FiPackage} mr={1} /> Products
            </Badge>
          </CardFooter>
        </Card>

        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Customers</StatLabel>
              <StatNumber fontSize="2xl">{mockStats.totalCustomers}</StatNumber>
              {renderChangeIndicator(mockStats.customersChange)}
            </Stat>
          </CardBody>
          <CardFooter pt={0}>
            <Badge colorScheme="orange" p={1} borderRadius="md">
              <Icon as={FiUsers} mr={1} /> Customers
            </Badge>
          </CardFooter>
        </Card>
      </SimpleGrid>

      {/* Main Charts */}
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6} mb={6}>
        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardHeader pb={2}>
            <Flex justify="space-between" align="center">
              <Box>
                <Text fontWeight="bold">Sales Overview</Text>
                <Text fontSize="sm" color="gray.500">
                  {timeRange === 'month' 
                    ? 'This month' 
                    : timeRange === 'week'
                    ? 'Last 7 days'
                    : timeRange === 'quarter'
                    ? 'This quarter'
                    : 'This year'}
                </Text>
              </Box>
              <Select 
                size="sm" 
                maxW="150px" 
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="sales">Sales</option>
                <option value="orders">Orders</option>
                <option value="customers">Customers</option>
              </Select>
            </Flex>
          </CardHeader>
          <CardBody>
            <Box h="300px">
              <SalesChart timeRange={timeRange} reportType={reportType} />
            </Box>
          </CardBody>
        </Card>

        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardHeader pb={2}>
            <Text fontWeight="bold">Product Categories</Text>
            <Text fontSize="sm" color="gray.500">
              Distribution of products by category
            </Text>
          </CardHeader>
          <CardBody>
            <Box h="300px">
              <ProductCategories />
            </Box>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* Additional Reports */}
      <Card bg={cardBg} border="1px" borderColor={borderColor} mb={6}>
        <CardHeader pb={2}>
          <Text fontWeight="bold">Top Performing Products</Text>
          <Text fontSize="sm" color="gray.500">
            Best selling products by revenue
          </Text>
        </CardHeader>
        <CardBody>
          <Box h="300px" display="flex" alignItems="center" justifyContent="center">
            <Text color="gray.500">Top products chart will be displayed here</Text>
          </Box>
        </CardBody>
      </Card>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardHeader pb={2}>
            <Text fontWeight="bold">Sales by Region</Text>
            <Text fontSize="sm" color="gray.500">
              Revenue distribution by location
            </Text>
          </CardHeader>
          <CardBody>
            <Box h="300px" display="flex" alignItems="center" justifyContent="center">
              <Text color="gray.500">Regional sales map will be displayed here</Text>
            </Box>
          </CardBody>
        </Card>

        <Card bg={cardBg} border="1px" borderColor={borderColor}>
          <CardHeader pb={2}>
            <Text fontWeight="bold">Recent Activity</Text>
            <Text fontSize="sm" color="gray.500">
              Latest system activities
            </Text>
          </CardHeader>
          <CardBody>
            <Box h="300px" display="flex" alignItems="center" justifyContent="center">
              <Text color="gray.500">Activity log will be displayed here</Text>
            </Box>
          </CardBody>
        </Card>
      </SimpleGrid>
    </Box>
  );
};

export default Reports;
