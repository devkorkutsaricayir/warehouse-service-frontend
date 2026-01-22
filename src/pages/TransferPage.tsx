import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  Box,
  VStack,
  Button,
  Select,
  FormControl,
  FormLabel,
  Alert,
  AlertIcon,
  Text,
  SimpleGrid,
  Card,
  CardBody,
  HStack,
  Badge,
  Input,
} from '@chakra-ui/react';
import { PageHeader } from '@/components/molecules/PageHeader';
import { BarcodeInput, LoadingSpinner, ErrorAlert } from '@/components/atoms';
import { transferService } from '@/services/transferService';
import { warehouseService } from '@/services/warehouseService';
import { stockService } from '@/services/stockService';
import { useAuth } from '@/store/authContext';
import type { TransferItem } from '@/types';

export const TransferPage: React.FC = () => {
  const { user } = useAuth();
  const [fromWarehouseId, setFromWarehouseId] = useState(user?.warehouseId || '');
  const [toWarehouseId, setToWarehouseId] = useState('');
  const [barcode, setBarcode] = useState('');
  const [quantity, setQuantity] = useState('');
  const [items, setItems] = useState<TransferItem[]>([]);

  // Depo listesi
  const { data: warehouses, isLoading: warehousesLoading } = useQuery({
    queryKey: ['warehouses'],
    queryFn: warehouseService.list,
  });

  // Barkod ile stok bilgisi
  const { data: stockItem } = useQuery({
    queryKey: ['stock', 'barcode', barcode, fromWarehouseId],
    queryFn: () => stockService.getByBarcode(barcode, fromWarehouseId),
    enabled: barcode.length >= 3 && !!fromWarehouseId,
  });

  // Transfer oluştur
  const createTransferMutation = useMutation({
    mutationFn: transferService.create,
    onSuccess: () => {
      setItems([]);
      setBarcode('');
      setQuantity('');
      setToWarehouseId('');
    },
  });

  const handleBarcodeScan = (scannedBarcode: string) => {
    setBarcode(scannedBarcode);
  };

  const handleAddItem = () => {
    if (!barcode || !quantity || !stockItem) return;

    const numQuantity = parseFloat(quantity);
    if (isNaN(numQuantity) || numQuantity <= 0) return;

    const existingItemIndex = items.findIndex((item) => item.barcode === barcode);
    if (existingItemIndex >= 0) {
      // Mevcut item'ı güncelle
      const updatedItems = [...items];
      updatedItems[existingItemIndex].quantity += numQuantity;
      setItems(updatedItems);
    } else {
      // Yeni item ekle
      setItems([...items, { barcode, quantity: numQuantity, name: stockItem.name }]);
    }

    setBarcode('');
    setQuantity('');
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleCreateTransfer = () => {
    if (!fromWarehouseId || !toWarehouseId || items.length === 0) return;

    createTransferMutation.mutate({
      fromWarehouseId,
      toWarehouseId,
      items,
    });
  };

  if (warehousesLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Box>
      <PageHeader
        title="Depo Transfer"
        subtitle="Depolar arası ürün transferi yapın"
      />

      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Gönderen Depo</FormLabel>
          <Select
            value={fromWarehouseId}
            onChange={(e) => setFromWarehouseId(e.target.value)}
            size="lg"
          >
            <option value="">Depo seçin</option>
            {warehouses?.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Alıcı Depo</FormLabel>
          <Select
            value={toWarehouseId}
            onChange={(e) => setToWarehouseId(e.target.value)}
            size="lg"
          >
            <option value="">Depo seçin</option>
            {warehouses
              ?.filter((w) => w.id !== fromWarehouseId)
              .map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
              ))}
          </Select>
        </FormControl>

        {stockItem && (
          <Alert status="success" borderRadius="md">
            <AlertIcon />
            <Text>
              <strong>{stockItem.name}</strong> - Mevcut: {stockItem.quantity} {stockItem.unit}
            </Text>
          </Alert>
        )}

        <BarcodeInput
          onScan={handleBarcodeScan}
          placeholder="Barkod okuyun..."
          autoFocus
          value={barcode}
          onChange={setBarcode}
        />

        <FormControl>
          <FormLabel>Transfer Miktarı</FormLabel>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            size="xl"
            placeholder="Miktar girin"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && barcode && quantity) {
                handleAddItem();
              }
            }}
          />
        </FormControl>

        <Button
          colorScheme="brand"
          size="xl"
          onClick={handleAddItem}
          isDisabled={!barcode || !quantity || !stockItem}
        >
          Listeye Ekle
        </Button>

        {items.length > 0 && (
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
              Transfer Listesi ({items.length} ürün)
            </Text>
            <SimpleGrid columns={{ base: 1 }} spacing={3}>
              {items.map((item, index) => (
                <Card key={index}>
                  <CardBody>
                    <HStack justify="space-between">
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="bold">{item.name || item.barcode}</Text>
                        <Text fontSize="sm" color="gray.600">
                          {item.barcode}
                        </Text>
                      </VStack>
                      <VStack align="end" spacing={2}>
                        <Badge colorScheme="brand" fontSize="md">
                          {item.quantity} adet
                        </Badge>
                        <Button
                          size="sm"
                          colorScheme="error"
                          variant="ghost"
                          onClick={() => handleRemoveItem(index)}
                        >
                          Kaldır
                        </Button>
                      </VStack>
                    </HStack>
                  </CardBody>
                </Card>
              ))}
            </SimpleGrid>
          </Box>
        )}

        {createTransferMutation.error && <ErrorAlert error={createTransferMutation.error} />}

        {createTransferMutation.isSuccess && (
          <Alert status="success" borderRadius="md">
            <AlertIcon />
            Transfer başarıyla oluşturuldu!
          </Alert>
        )}

        <Button
          colorScheme="success"
          size="xl"
          onClick={handleCreateTransfer}
          isLoading={createTransferMutation.isPending}
          isDisabled={!fromWarehouseId || !toWarehouseId || items.length === 0}
        >
          Transferi Oluştur
        </Button>
      </VStack>
    </Box>
  );
};
