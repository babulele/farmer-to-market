import {
  Box,
  Flex,
  Text,
  IconButton,
  Stack,
  Collapse,
  Icon,
  Link,
  useColorModeValue,
  useDisclosure,
  BoxProps,
  FlexProps,
  useColorMode,
} from '@chakra-ui/react';
import {
  FiHome,
  FiUsers,
  FiPackage,
  FiShoppingCart,
  FiBarChart2,
  FiChevronDown,
  FiChevronRight,
  FiSettings,
  FiLogOut,
} from 'react-icons/fi';
import { IconType } from 'react-icons';
import { NavLink as RouterLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface NavItem extends FlexProps {
  icon: IconType;
  children: React.ReactNode;
  to: string;
  isNested?: boolean;
}

const NavItem = ({ icon, children, to, isNested = false, ...rest }: NavItem) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  const activeBg = useColorModeValue('brand.50', 'whiteAlpha.200');
  const activeColor = useColorModeValue('brand.600', 'white');
  const hoverBg = useColorModeValue('gray.100', 'whiteAlpha.200');

  return (
    <Link
      as={RouterLink}
      to={to}
      style={{ textDecoration: 'none' }}
      _focus={{ boxShadow: 'none' }}
    >
      <Flex
        align="center"
        p="3"
        mx="2"
        borderRadius="lg"
        role="group"
        cursor="pointer"
        bg={isActive ? activeBg : 'transparent'}
        color={isActive ? activeColor : 'inherit'}
        _hover={{
          bg: isActive ? activeBg : hoverBg,
          color: isActive ? activeColor : 'inherit',
        }}
        pl={isNested ? 10 : 4}
        {...rest}
      >
        {icon && (
          <Icon
            mr="4"
            fontSize="16"
            _groupHover={{
              color: isActive ? activeColor : 'inherit',
            }}
            as={icon}
          />
        )}
        {children}
      </Flex>
    </Link>
  );
};

interface SidebarProps extends BoxProps {
  onClose: () => void;
  isOpen: boolean;
}

const Sidebar = ({ onClose, isOpen, ...rest }: SidebarProps) => {
  const { colorMode } = useColorMode();
  const { logout } = useAuth();
  const bgColor = useColorModeValue('white', 'gray.900');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box
      as="nav"
      pos="fixed"
      top="0"
      left="0"
      zIndex="sticky"
      h="full"
      pb={10}
      overflowX="hidden"
      overflowY="auto"
      bg={bgColor}
      borderRightWidth="1px"
      borderRightColor={borderColor}
      w={{ base: 'full', md: 60 }}
      {...rest}
    >
      <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
        <Text fontSize="2xl" fontFamily="monospace" fontWeight="bold">
          Farmer2Market
        </Text>
      </Flex>
      <Stack spacing={1}>
        <NavItem icon={FiHome} to="/">
          Dashboard
        </NavItem>
        <NavItem icon={FiUsers} to="/users">
          Users
        </NavItem>
        <NavItem icon={FiPackage} to="/products">
          Products
        </NavItem>
        <NavItem icon={FiShoppingCart} to="/orders">
          Orders
        </NavItem>
        <NavItem icon={FiBarChart2} to="/reports">
          Reports
        </NavItem>
        
        <Box mt={4} px={6} pt={4} borderTopWidth="1px" borderColor={borderColor}>
          <NavItem 
            icon={FiLogOut} 
            to="/login"
            onClick={(e) => {
              e.preventDefault();
              logout();
            }}
          >
            Logout
          </NavItem>
        </Box>
      </Stack>
    </Box>
  );
};

export default Sidebar;
