import { Box, Text, VStack, HStack } from '@chakra-ui/react';
import dynamic from 'next/dynamic';

// Dynamically import the pie chart to avoid SSR issues
const ResponsivePie = dynamic(
  () => import('@nivo/pie').then((mod) => mod.ResponsivePie),
  { ssr: false }
);

const ProductCategories = () => {
  const data = [
    {
      id: 'Vegetables',
      label: 'Vegetables',
      value: 35,
      color: '#48BB78',
    },
    {
      id: 'Fruits',
      label: 'Fruits',
      value: 25,
      color: '#F6AD55',
    },
    {
      id: 'Grains',
      label: 'Grains',
      value: 20,
      color: '#F6E05E',
    },
    {
      id: 'Dairy',
      label: 'Dairy',
      value: 15,
      color: '#BEE3F8',
    },
    {
      id: 'Other',
      label: 'Other',
      value: 5,
      color: '#B794F4',
    },
  ];


  return (
    <Box h="300px">
      <ResponsivePie
        data={data}
        margin={{ top: 10, right: 10, bottom: 80, left: 10 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        colors={data.map(d => d.color)}
        borderWidth={1}
        borderColor={{
          from: 'color',
          modifiers: [
            [
              'darker',
              0.2
            ]
          ]
        }}
        enableArcLinkLabels={false}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{
          from: 'color',
          modifiers: [
            [
              'darker',
              2
            ]
          ]
        }}
        legends={[]}
      />
      
      <VStack spacing={2} mt={4} align="stretch">
        {data.map((item) => (
          <HStack key={item.id} justify="space-between">
            <HStack>
              <Box w={3} h={3} borderRadius="sm" bg={item.color} />
              <Text fontSize="sm">{item.label}</Text>
            </HStack>
            <Text fontSize="sm" fontWeight="medium">{item.value}%</Text>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
};

export default ProductCategories;
