import { Box, Text, useColorModeValue } from '@chakra-ui/react';
import { ResponsiveLine } from '@nivo/line';

interface SalesChartProps {
  timeRange: string;
}

const SalesChart = ({ timeRange }: SalesChartProps) => {
  // Generate mock data based on time range
  const generateData = () => {
    const data = [];
    let days = 7;
    
    if (timeRange === 'month') {
      days = 30;
    } else if (timeRange === 'year') {
      days = 12;
    }
    
    for (let i = 0; i < days; i++) {
      data.push({
        x: timeRange === 'year' ? `Month ${i + 1}` : `Day ${i + 1}`,
        y: Math.floor(Math.random() * 1000) + 500,
      });
    }
    
    return [
      {
        id: 'sales',
        data,
      },
    ];
  };

  const theme = {
    text: {
      fill: useColorModeValue('#4A5568', '#A0AEC0'),
      fontSize: 11,
    },
    axis: {
      domain: {
        line: {
          stroke: useColorModeValue('#E2E8F0', '#2D3748'),
        },
      },
      ticks: {
        line: {
          stroke: useColorModeValue('#E2E8F0', '#2D3748'),
        },
      },
    },
    grid: {
      line: {
        stroke: useColorModeValue('#E2E8F0', '#2D3748'),
      },
    },
  };

  return (
    <Box h="300px">
      <ResponsiveLine
        data={generateData()}
        margin={{ top: 20, right: 20, bottom: 60, left: 60 }}
        xScale={{ type: 'point' }}
        yScale={{
          type: 'linear',
          min: 'auto',
          max: 'auto',
          stacked: true,
          reverse: false,
        }}
        curve="monotoneX"
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: timeRange === 'year' ? 0 : 45,
          legend: timeRange === 'year' ? 'Months' : timeRange === 'month' ? 'Days' : 'Weeks',
          legendOffset: 40,
          legendPosition: 'middle',
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Sales ($)',
          legendOffset: -50,
          legendPosition: 'middle',
        }}
        colors={['#4299E1']}
        pointSize={8}
        pointColor={{ theme: 'background' }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'serieColor' }}
        pointLabelYOffset={-12}
        useMesh={true}
        theme={theme}
      />
    </Box>
  );
};

export default SalesChart;
