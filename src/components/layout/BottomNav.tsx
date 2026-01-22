import { Box, HStack, IconButton, Text, VStack } from '@chakra-ui/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaBox, FaClipboardList, FaExchangeAlt, FaTruck, FaCog } from 'react-icons/fa';

interface NavItem {
  path: string;
  icon: React.ElementType;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/dashboard', icon: FaHome, label: 'Ana Sayfa' },
  { path: '/stock', icon: FaBox, label: 'Stok' },
  { path: '/counting', icon: FaClipboardList, label: 'Sayım' },
  { path: '/transfer', icon: FaExchangeAlt, label: 'Transfer' },
  { path: '/shipment', icon: FaTruck, label: 'Sevk' },
  { path: '/settings', icon: FaCog, label: 'Ayarlar' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      bg="white"
      borderTop="1px"
      borderColor="gray.200"
      px={2}
      py={2}
      zIndex={1000}
      boxShadow="0 -2px 10px rgba(0,0,0,0.1)"
    >
      <HStack justify="space-around" spacing={0}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <VStack
              key={item.path}
              spacing={1}
              flex="1"
              cursor="pointer"
              onClick={() => navigate(item.path)}
              color={isActive ? 'brand.500' : 'gray.600'}
            >
              <IconButton
                aria-label={item.label}
                icon={<Icon />}
                variant="ghost"
                size="lg"
                colorScheme={isActive ? 'brand' : 'gray'}
                fontSize="xl"
              />
              <Text fontSize="xs" fontWeight={isActive ? 'bold' : 'normal'}>
                {item.label}
              </Text>
            </VStack>
          );
        })}
      </HStack>
    </Box>
  );
};
