import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  VStack,
  Button,
  Input,
  FormControl,
  FormLabel,
  Alert,
  AlertIcon,
  Text,
  SimpleGrid,
  Card,
  CardBody,
  HStack,
  InputGroup,
  InputLeftElement,
} from '@chakra-ui/react';
import { FaSearch } from 'react-icons/fa';
import { PageHeader } from '@/components/molecules/PageHeader';
import { OrderCard, OrderItemCard, ShipmentProgress } from '@/components/molecules';
import { BarcodeInput, LoadingSpinner, ErrorAlert } from '@/components/atoms';
import { orderService } from '@/services/orderService';
import { useAuth } from '@/store/authContext';

export const ShipmentPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [barcode, setBarcode] = useState('');
  const [quantity, setQuantity] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Sevk edilmemiş siparişleri listele
  const {
    data: orders,
    isLoading: ordersLoading,
    error: ordersError,
  } = useQuery({
    queryKey: ['orders', 'pending'],
    queryFn: orderService.listPendingOrders,
  });

  // Seçilen sipariş detayı
  const {
    data: selectedOrder,
    isLoading: orderLoading,
    error: orderError,
  } = useQuery({
    queryKey: ['orders', selectedOrderId],
    queryFn: () => orderService.getOrderById(selectedOrderId!),
    enabled: !!selectedOrderId,
  });

  // Sevk işlemini başlat
  const startShipmentMutation = useMutation({
    mutationFn: (orderId: string) => orderService.startShipment(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });

  // Sayılan ürünü ekle
  const addCountedItemMutation = useMutation({
    mutationFn: ({ orderId, item }: { orderId: string; item: { barcode: string; quantity: number } }) =>
      orderService.addCountedItem(orderId, item),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', selectedOrderId] });
      setBarcode('');
      setQuantity('');
    },
  });

  // Sevk işlemini tamamla
  const completeShipmentMutation = useMutation({
    mutationFn: (orderId: string) => orderService.completeShipment(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setSelectedOrderId(null);
      setBarcode('');
      setQuantity('');
    },
  });

  const handleOrderSelect = (orderId: string) => {
    setSelectedOrderId(orderId);
    // Eğer sipariş pending ise, sevk işlemini başlat
    const order = orders?.find((o) => o.id === orderId);
    if (order && order.status === 'pending') {
      startShipmentMutation.mutate(orderId);
    }
  };

  const handleBarcodeScan = (scannedBarcode: string) => {
    setBarcode(scannedBarcode);
  };

  const handleAddCountedItem = () => {
    if (!selectedOrderId || !barcode || !quantity) return;

    const numQuantity = parseFloat(quantity);
    if (isNaN(numQuantity) || numQuantity < 0) return;

    addCountedItemMutation.mutate({
      orderId: selectedOrderId,
      item: { barcode, quantity: numQuantity },
    });
  };

  const handleCompleteShipment = () => {
    if (!selectedOrderId) return;
    completeShipmentMutation.mutate(selectedOrderId);
  };

  // Siparişteki ürünü bul
  const foundItem = selectedOrder?.items.find((item) => item.barcode === barcode);
  const allItemsCounted =
    selectedOrder?.items.every((item) => item.countedQuantity > 0) ?? false;

  // Filtrelenmiş siparişler (arama terimine göre)
  const filteredOrders = orders?.filter((order) => {
    if (!searchTerm.trim()) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      order.orderNumber.toLowerCase().includes(searchLower) ||
      order.customer.name.toLowerCase().includes(searchLower)
    );
  });

  // Liste görünümü
  if (!selectedOrderId) {
    return (
      <Box>
        <PageHeader
          title="Sevk İşlemleri"
          subtitle="Sevk edilmemiş siparişleri seçin ve sayım yapın"
        />

        {/* Arama Kutusu */}
        <Box mb={4}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none">
              <FaSearch color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder="Sipariş numarası veya cari adı ile ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              bg="white"
            />
          </InputGroup>
        </Box>

        {ordersLoading && <LoadingSpinner />}
        {ordersError && <ErrorAlert error={ordersError} title="Siparişler yüklenemedi" />}

        {orders && orders.length === 0 && (
          <Alert status="info" borderRadius="md">
            <AlertIcon />
            Sevk edilmemiş sipariş bulunmuyor.
          </Alert>
        )}

        {filteredOrders && filteredOrders.length === 0 && orders && orders.length > 0 && (
          <Alert status="warning" borderRadius="md">
            <AlertIcon />
            Arama kriterlerine uygun sipariş bulunamadı.
          </Alert>
        )}

        {filteredOrders && filteredOrders.length > 0 && (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onClick={() => handleOrderSelect(order.id)}
              />
            ))}
          </SimpleGrid>
        )}
      </Box>
    );
  }

  // Detay ve sayım görünümü
  return (
    <Box>
      <PageHeader
        title={`Sevk: ${selectedOrder?.orderNumber || ''}`}
        subtitle={selectedOrder?.customer.name}
        showBackButton
        backUrl="/shipment"
        actions={
          <Button
            colorScheme="success"
            size="lg"
            onClick={handleCompleteShipment}
            isLoading={completeShipmentMutation.isPending}
            isDisabled={!allItemsCounted}
          >
            Sevk Et
          </Button>
        }
      />

      {orderLoading && <LoadingSpinner />}
      {orderError && <ErrorAlert error={orderError} title="Sipariş yüklenemedi" />}

      {selectedOrder && (
        <VStack spacing={4} align="stretch">
          {/* Müşteri Bilgileri */}
          <Card>
            <CardBody>
              <VStack align="stretch" spacing={2}>
                <Text fontSize="sm" color="gray.600">
                  <strong>Müşteri:</strong> {selectedOrder.customer.name}
                </Text>
                {selectedOrder.customer.address && (
                  <Text fontSize="sm" color="gray.600">
                    <strong>Adres:</strong> {selectedOrder.customer.address}
                    {selectedOrder.customer.city && `, ${selectedOrder.customer.city}`}
                  </Text>
                )}
                {selectedOrder.customer.phone && (
                  <Text fontSize="sm" color="gray.600">
                    <strong>Telefon:</strong> {selectedOrder.customer.phone}
                  </Text>
                )}
              </VStack>
            </CardBody>
          </Card>

          {/* İlerleme Göstergesi */}
          <ShipmentProgress order={selectedOrder} />

          {/* Barkod Okuma */}
          <BarcodeInput
            onScan={handleBarcodeScan}
            placeholder="Barkod okuyun..."
            autoFocus
            value={barcode}
            onChange={setBarcode}
          />

          {/* Bulunan Ürün Bilgisi */}
          {foundItem && (
            <Alert status="success" borderRadius="md">
              <AlertIcon />
              <VStack align="start" spacing={1}>
                <Text fontWeight="bold">{foundItem.name}</Text>
                <Text fontSize="sm">
                  Beklenen: {foundItem.expectedQuantity} {foundItem.unit} | Sayılan:{' '}
                  {foundItem.countedQuantity} {foundItem.unit}
                </Text>
              </VStack>
            </Alert>
          )}

          {barcode && !foundItem && (
            <Alert status="error" borderRadius="md">
              <AlertIcon />
              Bu barkod siparişte bulunmuyor: <strong>{barcode}</strong>
            </Alert>
          )}

          {/* Miktar Girişi */}
          <FormControl>
            <FormLabel>Sayılan Miktar</FormLabel>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              size="xl"
              placeholder="Miktar girin"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && barcode && quantity && foundItem) {
                  handleAddCountedItem();
                }
              }}
            />
          </FormControl>

          {/* Ekle Butonu */}
          <Button
            colorScheme="brand"
            size="xl"
            onClick={handleAddCountedItem}
            isLoading={addCountedItemMutation.isPending}
            isDisabled={!barcode || !quantity || !foundItem}
          >
            Ekle
          </Button>

          {addCountedItemMutation.error && <ErrorAlert error={addCountedItemMutation.error} />}

          {/* Sipariş Ürünleri Listesi */}
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
              Sipariş Ürünleri ({selectedOrder.items.length})
            </Text>
            <SimpleGrid columns={{ base: 1 }} spacing={3}>
              {selectedOrder.items.map((item, index) => (
                <OrderItemCard
                  key={index}
                  item={item}
                  isCounted={item.countedQuantity > 0}
                />
              ))}
            </SimpleGrid>
          </Box>

          {/* Tamamlama Uyarısı */}
          {allItemsCounted && (
            <Alert status="success" borderRadius="md">
              <AlertIcon />
              Tüm ürünler sayıldı. Sevk işlemini tamamlayabilirsiniz.
            </Alert>
          )}
        </VStack>
      )}
    </Box>
  );
};
