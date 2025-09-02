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
  useDisclosure,
} from '@chakra-ui/react';
import { FiSearch, FiUserPlus, FiEdit2, FiTrash2, FiMoreVertical } from 'react-icons/fi';

// Mock data - replace with API call
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+254712345678',
    role: 'farmer',
    status: 'active',
    joined: '2023-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+254712345679',
    role: 'buyer',
    status: 'active',
    joined: '2023-02-20',
  },
];

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cardBg = useColorModeValue('white', 'gray.700');

  // Filter users based on search and role
  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm);
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Users</Heading>
        <Button
          leftIcon={<FiUserPlus />}
          colorScheme="blue"
          onClick={onOpen}
        >
          Add User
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
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          <Select
            placeholder="Filter by role"
            maxW="200px"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="farmer">Farmers</option>
            <option value="buyer">Buyers</option>
            <option value="admin">Admins</option>
          </Select>
        </Flex>
      </Box>

      {/* Users Table */}
      <Box bg={cardBg} p={4} borderRadius="lg" boxShadow="sm">
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Email</Th>
                <Th>Phone</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th>Joined</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredUsers.length === 0 ? (
                <Tr>
                  <Td colSpan={7} textAlign="center">
                    No users found
                  </Td>
                </Tr>
              ) : (
                filteredUsers.map((user) => (
                  <Tr key={user.id}>
                    <Td fontWeight="medium">{user.name}</Td>
                    <Td>{user.email}</Td>
                    <Td>{user.phone}</Td>
                    <Td textTransform="capitalize">{user.role}</Td>
                    <Td>
                      <Badge
                        colorScheme={user.status === 'active' ? 'green' : 'red'}
                        variant="subtle"
                        textTransform="capitalize"
                      >
                        {user.status}
                      </Badge>
                    </Td>
                    <Td>{new Date(user.joined).toLocaleDateString()}</Td>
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
                          <MenuItem icon={<FiEdit2 />}>
                            Edit
                          </MenuItem>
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

export default Users;
