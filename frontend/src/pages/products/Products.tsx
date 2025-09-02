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
  Image,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiMoreVertical, FiPackage } from 'react-icons/fi';

// Mock data - replace with API call
const mockProducts = [
  {
    id: '1',
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    price: 150,
    stock: 45,
    unit: 'kg',
    farmer: 'John Doe',
    status: 'in_stock',
    image: 'https://via.placeholder.com/40',
  },
  {
    id: '2',
    name: 'Organic Bananas',
    category: 'Fruits',
    price: 120,
    stock: 32,
    unit: 'bunch',
    farmer: 'Jane Smith',
    status: 'in_stock',
    image: 'https://via.placeholder.com/40',
  },
  {
    id: '3',
    name: 'Carrots',
    category: 'Vegetables',
    price: 80,
    stock: 0,
    unit: 'kg',
    farmer: 'Mike Johnson',
    status: 'out_of_stock',
    image: 'https://via.placeholder.com/40',
  },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cardBg = useColorModeValue('white', 'gray.700');

  // Get unique categories for filter
  const categories = ['all', ...new Set(mockProducts.map((p) => p.category))];

  // Filter products
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Products</Heading>
        <Button
          leftIcon={<FiPlus />}
          colorScheme="blue"
          onClick={onOpen}
        >
          Add Product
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
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          
          <Select
            placeholder="Category"
            maxW="200px"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </Select>
          
          <Select
            placeholder="Status"
            maxW="200px"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="in_stock">In Stock</option>
            <option value="low_stock">Low Stock</option>
            <option value="out_of_stock">Out of Stock</option>
          </Select>
        </Flex>
      </Box>

      {/* Products Table */}
      <Box bg={cardBg} p={4} borderRadius="lg" boxShadow="sm">
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Product</Th>
                <Th>Category</Th>
                <Th isNumeric>Price</Th>
                <Th>Stock</Th>
                <Th>Farmer</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredProducts.length === 0 ? (
                <Tr>
                  <Td colSpan={7} textAlign="center">
                    No products found
                  </Td>
                </Tr>
              ) : (
                filteredProducts.map((product) => (
                  <Tr key={product.id}>
                    <Td>
                      <Flex align="center">
                        <Image
                          src={product.image}
                          alt={product.name}
                          boxSize="40px"
                          objectFit="cover"
                          mr={3}
                          borderRadius="md"
                        />
                        <Box>
                          <Text fontWeight="medium">{product.name}</Text>
                          <Text fontSize="sm" color="gray.500">
                            {product.unit}
                          </Text>
                        </Box>
                      </Flex>
                    </Td>
                    <Td textTransform="capitalize">{product.category}</Td>
                    <Td isNumeric fontWeight="bold">
                      {formatCurrency(product.price)}
                    </Td>
                    <Td>{product.stock} {product.unit}</Td>
                    <Td>{product.farmer}</Td>
                    <Td>
                      <Badge
                        colorScheme={
                          product.status === 'in_stock'
                            ? 'green'
                            : product.status === 'low_stock'
                            ? 'orange'
                            : 'red'
                        }
                        variant="subtle"
                        textTransform="capitalize"
                      >
                        {product.status.replace('_', ' ')}
                      </Badge>
                    </Td>
                    <Td>
                      <Menu>
                        <MenuButton
                          as={Button}
                          variant="ghost"
                          size="sm"
                          px={2}
                        >
                          <FiMoreVertical />
                        </MenuButton>
                        <MenuList>
                          <MenuItem icon={<FiEdit2 />}>Edit</MenuItem>
                          <MenuItem icon={<FiTrash2 />} color="red.500">
                            Delete
                          </MenuItem>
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

export default Products;
