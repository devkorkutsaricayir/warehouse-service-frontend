import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Box, VStack, SimpleGrid, Alert, AlertIcon, Text } from '@chakra-ui/react';
import { PageHeader } from '@/components/molecules/PageHeader';
import { BarcodeInput, LoadingSpinner, ErrorAlert } from '@/components/atoms';
import { StockCard } from '@/components/molecules/StockCard';
import { stockService } from '@/services/stockService';
import type { StockItem } from '@/types';

export const StockPage: React.FC = () => {
  const [barcode, setBarcode] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const {
    data: stockItems,
    isLoading,
    error,
  } = useQuery<StockItem[]>({
    queryKey: ['stock', 'search', searchTerm],
    queryFn: () => stockService.search({ barcode: searchTerm, name: searchTerm }),
    enabled: searchTerm.length >= 3,
  });

  const handleBarcodeScan = (scannedBarcode: string) => {
    setSearchTerm(scannedBarcode);
    setBarcode(scannedBarcode);
  };

  return (
    <Box>
      <PageHeader
        title="Stok Görüntüleme"
        subtitle="Barkod okuyarak veya arama yaparak stok bilgilerini görüntüleyin"
      />

      <VStack spacing={4} align="stretch">
        <BarcodeInput
          onScan={handleBarcodeScan}
          placeholder="Barkod okuyun veya ürün adı girin..."
          autoFocus
        />

        {barcode && (
          <Alert status="info" borderRadius="md">
            <AlertIcon />
            <Text>
              Aranan: <strong>{barcode}</strong>
            </Text>
          </Alert>
        )}

        {isLoading && <LoadingSpinner />}

        {error && <ErrorAlert error={error} title="Stok bilgisi alınamadı" />}

        {stockItems && stockItems.length === 0 && searchTerm && (
          <Alert status="warning" borderRadius="md">
            <AlertIcon />
            Arama sonucu bulunamadı.
          </Alert>
        )}

        {stockItems && stockItems.length > 0 && (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {stockItems.map((item) => (
              <StockCard key={item.id} item={item} />
            ))}
          </SimpleGrid>
        )}

        {!searchTerm && (
          <Alert status="info" borderRadius="md">
            <AlertIcon />
            Barkod okuyun veya en az 3 karakter arama yapın.
          </Alert>
        )}
      </VStack>
    </Box>
  );
};
