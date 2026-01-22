import { Box, Progress, HStack, Text, VStack } from '@chakra-ui/react';
import type { Order } from '@/types';

interface ShipmentProgressProps {
  order: Order;
}

export const ShipmentProgress: React.FC<ShipmentProgressProps> = ({ order }) => {
  const totalItems = order.items.length;
  const countedItems = order.items.filter((item) => item.countedQuantity > 0).length;
  const progress = totalItems > 0 ? (countedItems / totalItems) * 100 : 0;
  const isComplete = countedItems === totalItems && totalItems > 0;

  return (
    <Box>
      <VStack align="stretch" spacing={2}>
        <HStack justify="space-between">
          <Text fontSize="md" fontWeight="bold">
            Sayım İlerlemesi
          </Text>
          <Text fontSize="md" fontWeight="bold" color={isComplete ? 'success.600' : 'brand.600'}>
            {countedItems} / {totalItems} ürün
          </Text>
        </HStack>
        <Progress
          value={progress}
          colorScheme={isComplete ? 'success' : 'brand'}
          size="lg"
          borderRadius="md"
          isAnimated
        />
        <Text fontSize="sm" color="gray.600" textAlign="center">
          {isComplete
            ? 'Tüm ürünler sayıldı, sevk işlemi tamamlanabilir'
            : `${totalItems - countedItems} ürün daha sayılmalı`}
        </Text>
      </VStack>
    </Box>
  );
};
