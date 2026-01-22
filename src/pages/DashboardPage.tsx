import { Box, SimpleGrid, Card, CardBody, Heading, Text, VStack, HStack, Icon } from '@chakra-ui/react';
import { useAuth } from '@/store/authContext';
import { FaBox, FaClipboardList, FaExchangeAlt, FaTruck, FaWarehouse } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

interface DashboardCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  onClick: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, description, icon, color, onClick }) => {
  return (
    <Card
      cursor="pointer"
      onClick={onClick}
      _hover={{ shadow: 'lg', transform: 'translateY(-4px)' }}
      transition="all 0.2s"
      h="100%"
    >
      <CardBody>
        <VStack align="stretch" spacing={4}>
          <HStack justify="space-between">
            <Icon as={icon} boxSize={10} color={color} />
          </HStack>
          <VStack align="stretch" spacing={2}>
            <Heading size="md">{title}</Heading>
            <Text color="gray.600" fontSize="sm">
              {description}
            </Text>
          </VStack>
        </VStack>
      </CardBody>
    </Card>
  );
};

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box>
      <VStack align="stretch" spacing={6}>
        <Box>
          <Heading size="lg" mb={2}>
            Hoş Geldiniz, {user?.fullName || user?.username}
          </Heading>
          <Text color="gray.600">
            {user?.warehouseName ? `Depo: ${user.warehouseName}` : 'Depo seçilmedi'}
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
          <DashboardCard
            title="Stok Görüntüleme"
            description="Stok durumunu görüntüle ve ara"
            icon={FaBox}
            color="brand.500"
            onClick={() => navigate('/stock')}
          />
          <DashboardCard
            title="Sayım İşlemleri"
            description="Depo sayımı yap"
            icon={FaClipboardList}
            color="success.500"
            onClick={() => navigate('/counting')}
          />
          <DashboardCard
            title="Depo Transfer"
            description="Depolar arası transfer"
            icon={FaExchangeAlt}
            color="warning.500"
            onClick={() => navigate('/transfer')}
          />
          <DashboardCard
            title="Sevk İşlemleri"
            description="Sipariş sevkiyatı yap"
            icon={FaTruck}
            color="blue.500"
            onClick={() => navigate('/shipment')}
          />
          <DashboardCard
            title="Ayarlar"
            description="Uygulama ayarları"
            icon={FaWarehouse}
            color="gray.500"
            onClick={() => navigate('/settings')}
          />
        </SimpleGrid>
      </VStack>
    </Box>
  );
};
