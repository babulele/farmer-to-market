import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import { IconType } from 'react-icons';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: IconType;
  color: string;
}

const StatCard = ({ title, value, change, icon: Icon, color }: StatCardProps) => {
  const bgColor = useColorModeValue('white', 'gray.700');
  const textColor = useColorModeValue('gray.500', 'gray.400');
  const changeColor = change.startsWith('+') ? 'green.500' : 'red.500';

  return (
    <Box
      bg={bgColor}
      p={6}
      borderRadius="lg"
      boxShadow="sm"
      transition="all 0.3s"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: 'lg',
      }}
    >
      <Flex justify="space-between" align="center">
        <Box>
          <Text fontSize="sm" color={textColor} fontWeight="medium" mb={1}>
            {title}
          </Text>
          <Text fontSize="2xl" fontWeight="bold" mb={2}>
            {value}
          </Text>
          <Text
            fontSize="sm"
            color={changeColor}
            display="flex"
            alignItems="center"
          >
            {change}
            <Text as="span" ml={1} fontSize="xs">
              vs last period
            </Text>
          </Text>
        </Box>
        <Flex
          w={12}
          h={12}
          bg={`${color}15`}
          borderRadius="lg"
          align="center"
          justify="center"
        >
          <Icon size={24} color={color} />
        </Flex>
      </Flex>
    </Box>
  );
};

export default StatCard;
