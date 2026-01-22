import { Box, VStack, Card, CardBody, Heading, Text, Switch, FormControl, FormLabel, HStack } from '@chakra-ui/react';
import { PageHeader } from '@/components/molecules/PageHeader';
import { useAuth } from '@/store/authContext';
import { useColorMode } from '@chakra-ui/react';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box>
      <PageHeader title="Ayarlar" />

      <VStack spacing={4} align="stretch">
        <Card>
          <CardBody>
            <VStack align="stretch" spacing={4}>
              <Heading size="md" mb={2}>
                Kullanıcı Bilgileri
              </Heading>
              <Text>
                <strong>Ad Soyad:</strong> {user?.fullName || '-'}
              </Text>
              <Text>
                <strong>Kullanıcı Adı:</strong> {user?.username || '-'}
              </Text>
              <Text>
                <strong>E-posta:</strong> {user?.email || '-'}
              </Text>
              <Text>
                <strong>Rol:</strong> {user?.role || '-'}
              </Text>
              <Text>
                <strong>Depo:</strong> {user?.warehouseName || 'Depo seçilmedi'}
              </Text>
            </VStack>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <VStack align="stretch" spacing={4}>
              <Heading size="md" mb={2}>
                Görünüm Ayarları
              </Heading>
              <FormControl>
                <HStack justify="space-between">
                  <FormLabel mb={0}>Karanlık Mod</FormLabel>
                  <Switch isChecked={colorMode === 'dark'} onChange={toggleColorMode} size="lg" />
                </HStack>
              </FormControl>
            </VStack>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <VStack align="stretch" spacing={4}>
              <Heading size="md" mb={2}>
                Uygulama Bilgileri
              </Heading>
              <Text fontSize="sm" color="gray.600">
                Versiyon: 1.0.0
              </Text>
              <Text fontSize="sm" color="gray.600">
                LOGO Entegrasyonlu Depo Otomasyonu
              </Text>
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </Box>
  );
};
