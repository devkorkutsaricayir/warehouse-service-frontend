import { Card, CardBody, VStack, HStack, Text, Badge, Box } from '@chakra-ui/react';
import type { StockItem } from '@/types';

interface StockCardProps {
  item: StockItem;
  onClick?: () => void;
}

export const StockCard: React.FC<StockCardProps> = ({ item, onClick }) => {
  return (
    <Card
      cursor={onClick ? 'pointer' : 'default'}
      onClick={onClick}
      _hover={onClick ? { shadow: 'lg', transform: 'translateY(-2px)' } : {}}
      transition="all 0.2s"
    >
      <CardBody>
        <VStack align="stretch" spacing={3}>
          <HStack justify="space-between" align="start">
            <Box flex="1">
              <Text fontSize="lg" fontWeight="bold" mb={1}>
                {item.name}
              </Text>
              <Text fontSize="sm" color="gray.600">
                {item.barcode}
              </Text>
            </Box>
            <Badge colorScheme={item.quantity > 0 ? 'success' : 'error'} fontSize="md" px={2} py={1}>
              {item.quantity} {item.unit}
            </Badge>
          </HStack>
          {item.location && (
            <Text fontSize="sm" color="gray.500">
              Konum: {item.location}
            </Text>
          )}
          {item.description && (
            <Text fontSize="sm" color="gray.600" noOfLines={2}>
              {item.description}
            </Text>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};
