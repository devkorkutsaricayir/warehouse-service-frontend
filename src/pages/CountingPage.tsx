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
  Badge,
} from '@chakra-ui/react';
import { PageHeader } from '@/components/molecules/PageHeader';
import { BarcodeInput, ErrorAlert } from '@/components/atoms';
import { countingService } from '@/services/countingService';
import { stockService } from '@/services/stockService';
import { useAuth } from '@/store/authContext';
import type { CountingRequest } from '@/types';

export const CountingPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [barcode, setBarcode] = useState('');
  const [quantity, setQuantity] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Sayım oturumu başlat
  const startSessionMutation = useMutation({
    mutationFn: () => countingService.startSession(user?.warehouseId || ''),
    onSuccess: (data) => {
      setSessionId(data.id);
      queryClient.setQueryData(['counting', data.id], data);
    },
  });

  // Barkod ile stok bilgisi getir
  const { data: stockItem } = useQuery({
    queryKey: ['stock', 'barcode', barcode],
    queryFn: () => stockService.getByBarcode(barcode, user?.warehouseId),
    enabled: barcode.length >= 3 && !!sessionId,
  });

  // Sayım item ekle
  const addItemMutation = useMutation({
    mutationFn: (item: CountingRequest) => countingService.addItem(sessionId!, item),
    onSuccess: () => {
      setBarcode('');
      setQuantity('');
      queryClient.invalidateQueries({ queryKey: ['counting', sessionId] });
    },
  });

  // Sayım oturumu getir
  const { data: session } = useQuery({
    queryKey: ['counting', sessionId],
    queryFn: () => countingService.getSession(sessionId!),
    enabled: !!sessionId,
  });

  // Sayımı tamamla
  const completeMutation = useMutation({
    mutationFn: () => countingService.completeSession(sessionId!),
    onSuccess: () => {
      setSessionId(null);
      queryClient.invalidateQueries({ queryKey: ['counting'] });
    },
  });

  const handleBarcodeScan = (scannedBarcode: string) => {
    setBarcode(scannedBarcode);
    if (stockItem && quantity) {
      handleAddItem();
    }
  };

  const handleAddItem = () => {
    if (!barcode || !quantity || !sessionId) return;

    const numQuantity = parseFloat(quantity);
    if (isNaN(numQuantity) || numQuantity < 0) {
      return;
    }

    addItemMutation.mutate({
      barcode,
      quantity: numQuantity,
    });
  };

  const handleStartSession = () => {
    if (!user?.warehouseId) {
      return;
    }
    startSessionMutation.mutate();
  };

  const handleCompleteSession = () => {
    if (!sessionId) return;
    completeMutation.mutate();
  };

  if (!sessionId) {
    return (
      <Box>
        <PageHeader title="Sayım İşlemleri" subtitle="Yeni bir sayım oturumu başlatın" />
        <VStack spacing={4} align="stretch">
          <Alert status="info" borderRadius="md">
            <AlertIcon />
            Sayım işlemini başlatmak için aşağıdaki butona tıklayın.
          </Alert>
          <Button
            colorScheme="brand"
            size="xl"
            onClick={handleStartSession}
            isLoading={startSessionMutation.isPending}
            loadingText="Başlatılıyor..."
          >
            Sayım Oturumu Başlat
          </Button>
        </VStack>
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader
        title="Sayım İşlemleri"
        subtitle={`Oturum: ${sessionId.substring(0, 8)}...`}
        actions={
          <Button
            colorScheme="success"
            size="lg"
            onClick={handleCompleteSession}
            isLoading={completeMutation.isPending}
          >
            Tamamla
          </Button>
        }
      />

      <VStack spacing={4} align="stretch">
        <BarcodeInput
          onScan={handleBarcodeScan}
          placeholder="Barkod okuyun..."
          autoFocus
          value={barcode}
          onChange={setBarcode}
        />

        {stockItem && (
          <Alert status="success" borderRadius="md">
            <AlertIcon />
            <Text>
              <strong>{stockItem.name}</strong> - Mevcut: {stockItem.quantity} {stockItem.unit}
            </Text>
          </Alert>
        )}

        <FormControl>
          <FormLabel>Miktar</FormLabel>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            size="xl"
            placeholder="Sayılan miktarı girin"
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
          isLoading={addItemMutation.isPending}
          isDisabled={!barcode || !quantity}
        >
          Ekle
        </Button>

        {addItemMutation.error && <ErrorAlert error={addItemMutation.error} />}

        {session && session.items.length > 0 && (
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
              Sayılan Ürünler ({session.items.length})
            </Text>
            <SimpleGrid columns={{ base: 1 }} spacing={3}>
              {session.items.map((item, index) => (
                <Card key={index}>
                  <CardBody>
                    <HStack justify="space-between">
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="bold">{item.name}</Text>
                        <Text fontSize="sm" color="gray.600">
                          {item.barcode}
                        </Text>
                      </VStack>
                      <VStack align="end" spacing={1}>
                        <Text>
                          Beklenen: <strong>{item.expectedQuantity}</strong>
                        </Text>
                        <Text>
                          Sayılan: <strong>{item.actualQuantity}</strong>
                        </Text>
                        <Badge
                          colorScheme={item.difference === 0 ? 'success' : 'error'}
                          fontSize="md"
                        >
                          Fark: {item.difference > 0 ? '+' : ''}
                          {item.difference}
                        </Badge>
                      </VStack>
                    </HStack>
                  </CardBody>
                </Card>
              ))}
            </SimpleGrid>
          </Box>
        )}
      </VStack>
    </Box>
  );
};
