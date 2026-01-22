import { Card, CardBody, VStack, HStack, Text, Badge, Box, Heading } from '@chakra-ui/react';
import type { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onClick }) => {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'gray';
      case 'in_progress':
        return 'blue';
      case 'shipped':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'gray';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'Beklemede';
      case 'in_progress':
        return 'Sevk Ediliyor';
      case 'shipped':
        return 'Sevk Edildi';
      case 'cancelled':
        return 'İptal';
      default:
        return status;
    }
  };

  const totalItems = order.items.reduce((sum, item) => sum + item.expectedQuantity, 0);
  const countedItems = order.items.filter((item) => item.countedQuantity > 0).length;

  return (
    <Card
      cursor={onClick ? 'pointer' : 'default'}
      onClick={onClick}
      _hover={onClick ? { shadow: 'lg', transform: 'translateY(-2px)' } : {}}
      transition="all 0.2s"
      h="100%"
    >
      <CardBody>
        <VStack align="stretch" spacing={3}>
          <HStack justify="space-between" align="start">
            <Box flex="1">
              <Heading size="md" mb={1}>
                {order.orderNumber}
              </Heading>
              <Text fontSize="sm" color="gray.600" fontWeight="bold">
                {order.customer.name}
              </Text>
            </Box>
            <Badge colorScheme={getStatusColor(order.status)} fontSize="md" px={2} py={1}>
              {getStatusText(order.status)}
            </Badge>
          </HStack>

          <VStack align="stretch" spacing={1}>
            <Text fontSize="sm" color="gray.600">
              {order.customer.city && `${order.customer.city} - `}
              {order.customer.address}
            </Text>
            <Text fontSize="sm" color="gray.500">
              {totalItems} ürün, {order.items.length} çeşit
            </Text>
            {order.status === 'in_progress' && (
              <Text fontSize="sm" color="blue.600" fontWeight="medium">
                Sayılan: {countedItems}/{order.items.length} ürün
              </Text>
            )}
          </VStack>

          <HStack justify="space-between" pt={2} borderTop="1px" borderColor="gray.200">
            <Text fontSize="lg" fontWeight="bold" color="brand.500">
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
              }).format(order.totalAmount)}
            </Text>
            {order.expectedShipmentDate && (
              <Text fontSize="xs" color="gray.500">
                {new Date(order.expectedShipmentDate).toLocaleDateString('tr-TR')}
              </Text>
            )}
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
};
