import { useState } from 'react';
import { Box, SimpleGrid, Text, useColorModeValue, Heading, Stack, Flex } from '@chakra-ui/react';
import { FiUsers, FiPackage, FiShoppingCart, FiDollarSign } from 'react-icons/fi';
import StatCard from '../components/dashboard/StatCard';
import RecentOrders from '../components/dashboard/RecentOrders';
import SalesChart from '../components/dashboard/SalesChart';
import ProductCategories from '../components/dashboard/ProductCategories';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('month');
  const cardBg = useColorModeValue('white', 'gray.700');

  // Mock data - replace with actual API calls
  const stats = [
    {
      title: 'Total Users',
      value: '1,245',
      change: '+12.3%',
      icon: FiUsers,
      color: 'blue.500',
    },
    {
      title: 'Total Products',
      value: '856',
      change: '+5.2%',
      icon: FiPackage,
      color: 'green.500',
    },
    {
      title: 'Total Orders',
      value: '324',
      change: '+8.7%',
      icon: FiShoppingCart,
      color: 'orange.500',
    },
    {
      title: 'Total Revenue',
      value: '$24,567',
      change: '+15.4%',
      icon: FiDollarSign,
      color: 'purple.500',
    },
  ];

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Box>
          <Heading size="lg" mb={1}>
            Dashboard
          </Heading>
          <Text color="gray.500">Welcome back! Here's what's happening with your store.</Text>
        </Box>
        
        {/* Date Range Selector */}
        <Box>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: '1px solid #E2E8F0',
              backgroundColor: useColorModeValue('white', 'gray.700'),
              color: useColorModeValue('gray.700', 'white'),
            }}
          >
            <option value="week">Last 7 days</option>
            <option value="month">This month</option>
            <option value="year">This year</option>
          </select>
        </Box>
      </Flex>

      {/* Stats Cards */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6} mb={6}>
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </SimpleGrid>

      {/* Charts and Tables */}
      <Stack direction={{ base: 'column', lg: 'row' }} spacing={6}>
        <Box flex={2} bg={cardBg} p={6} borderRadius="lg" boxShadow="sm">
          <Text fontSize="lg" fontWeight="medium" mb={4}>
            Sales Overview
          </Text>
          <SalesChart timeRange={timeRange} />
        </Box>
        
        <Box flex={1} bg={cardBg} p={6} borderRadius="lg" boxShadow="sm">
          <Text fontSize="lg" fontWeight="medium" mb={4}>
            Top Categories
          </Text>
          <ProductCategories />
        </Box>
      </Stack>

      {/* Recent Orders */}
      <Box mt={6} bg={cardBg} p={6} borderRadius="lg" boxShadow="sm">
        <Text fontSize="lg" fontWeight="medium" mb={4}>
          Recent Orders
        </Text>
        <RecentOrders />
      </Box>
    </Box>
  );
};

export default Dashboard;
