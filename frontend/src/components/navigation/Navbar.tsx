import {
  Box,
  Flex,
  IconButton,
  useColorModeValue,
  HStack,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Text,
  useColorMode,
  Icon,
} from '@chakra-ui/react';
import { FiMenu, FiSun, FiMoon, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpen: () => void;
}

const Navbar = ({ onOpen }: NavbarProps) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const { user, logout } = useAuth();

  return (
    <Box
      bg={useColorModeValue('white', 'gray.800')}
      px={4}
      borderBottomWidth="1px"
      borderBottomColor={useColorModeValue('gray.200', 'gray.700')}
    >
      <Flex h={16} alignItems="center" justifyContent="space-between">
        <IconButton
          display={{ base: 'flex', md: 'none' }}
          onClick={onOpen}
          variant="ghost"
          icon={<FiMenu />}
          aria-label="Open menu"
        />

        <Box flex={1} />

        <HStack spacing={{ base: 2, md: 4 }}>
          <IconButton
            size="lg"
            variant="ghost"
            aria-label="Toggle color mode"
            icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
            onClick={toggleColorMode}
          />
          
          <IconButton
            size="lg"
            variant="ghost"
            aria-label="Notifications"
            icon={<FiBell />}
            position="relative"
          >
            <Box
              position="absolute"
              top={2}
              right={2}
              w={2}
              h={2}
              bg="red.500"
              borderRadius="full"
            />
          </IconButton>

          <Menu>
            <MenuButton
              as={Box}
              rounded="full"
              cursor="pointer"
              minW={0}
              _hover={{ opacity: 0.8 }}
            >
              <HStack>
                <Avatar size="sm" name={user?.name} bg="brand.500" color="white" />
                <Text display={{ base: 'none', md: 'flex' }} fontSize="sm">
                  {user?.name}
                </Text>
              </HStack>
            </MenuButton>
            <MenuList>
              <MenuItem icon={<FiUser />}>Profile</MenuItem>
              <MenuItem icon={<FiLogOut />} onClick={logout}>
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
