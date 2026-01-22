import { Box, HStack, Heading, IconButton, Menu, MenuButton, MenuList, MenuItem, Text } from '@chakra-ui/react';
import { useAuth } from '@/store/authContext';
import { FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <Box bg="white" borderBottom="1px" borderColor="gray.200" px={4} py={3} position="sticky" top={0} zIndex={1000}>
      <HStack justify="space-between" align="center">
        <Heading size="md" color="brand.500">
          Depo Otomasyonu
        </Heading>
        <Menu>
          <MenuButton
            as={IconButton}
            aria-label="Kullanıcı menüsü"
            icon={<FaUser />}
            variant="ghost"
            size="lg"
          />
          <MenuList>
            <MenuItem>
              <Text fontSize="sm" fontWeight="bold">
                {user?.fullName || user?.username}
              </Text>
            </MenuItem>
            <MenuItem>
              <Text fontSize="sm" color="gray.600">
                {user?.warehouseName || 'Depo seçilmedi'}
              </Text>
            </MenuItem>
            <MenuItem icon={<FaSignOutAlt />} onClick={handleLogout}>
              Çıkış Yap
            </MenuItem>
          </MenuList>
        </Menu>
      </HStack>
    </Box>
  );
};
