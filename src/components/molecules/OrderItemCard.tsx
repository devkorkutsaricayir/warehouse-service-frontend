import { Card, CardBody, VStack, HStack, Text, Badge, Box } from '@chakra-ui/react';
import type { OrderItem } from '@/types';

interface OrderItemCardProps {
  item: OrderItem;
  isCounted?: boolean;
}

export const OrderItemCard: React.FC<OrderItemCardProps> = ({ item, isCounted = false }) => {
  const difference = item.countedQuantity - item.expectedQuantity;
  const isComplete = item.countedQuantity >= item.expectedQuantity;

  return (
    <Card
      borderWidth={isCounted ? '2px' : '1px'}
      borderColor={isCounted ? (isComplete ? 'success.500' : 'warning.500') : 'gray.200'}
      bg={isCounted ? (isComplete ? 'success.50' : 'warning.50') : 'white'}
    >
      <CardBody>
        <VStack align="stretch" spacing={2}>
          <HStack justify="space-between" align="start">
            <Box flex="1">
              <Text fontSize="md" fontWeight="bold">
                {item.name}
              </Text>
              <Text fontSize="sm" color="gray.600">
                {item.barcode}
              </Text>
              {item.location && (
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Konum: {item.location}
                </Text>
              )}
            </Box>
            {isCounted && (
              <Badge
                colorScheme={isComplete ? 'success' : 'warning'}
                fontSize="sm"
                px={2}
                py={1}
              >
                {isComplete ? 'Tamam' : 'Eksik'}
              </Badge>
            )}
          </HStack>

          <HStack justify="space-between" pt={2} borderTop="1px" borderColor="gray.200">
            <VStack align="start" spacing={0}>
              <Text fontSize="xs" color="gray.600">
                Beklenen
              </Text>
              <Text fontSize="lg" fontWeight="bold">
                {item.expectedQuantity} {item.unit}
              </Text>
            </VStack>

            {isCounted ? (
              <VStack align="end" spacing={0}>
                <Text fontSize="xs" color="gray.600">
                  Sayılan
                </Text>
                <Text
                  fontSize="lg"
                  fontWeight="bold"
                  color={difference === 0 ? 'success.600' : difference > 0 ? 'warning.600' : 'error.600'}
                >
                  {item.countedQuantity} {item.unit}
                </Text>
                {difference !== 0 && (
                  <Text fontSize="xs" color={difference > 0 ? 'warning.600' : 'error.600'}>
                    {difference > 0 ? '+' : ''}
                    {difference} fark
                  </Text>
                )}
              </VStack>
            ) : (
              <VStack align="end" spacing={0}>
                <Text fontSize="xs" color="gray.400">
                  Henüz sayılmadı
                </Text>
                <Text fontSize="lg" fontWeight="bold" color="gray.400">
                  -
                </Text>
              </VStack>
            )}
          </HStack>

          <HStack justify="end" pt={1}>
            <Text fontSize="xs" color="gray.500">
              Birim Fiyat:{' '}
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
              }).format(item.price)}
            </Text>
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
};
