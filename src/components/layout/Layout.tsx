import { Outlet } from 'react-router-dom';
import { Box, Container } from '@chakra-ui/react';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';

export const Layout: React.FC = () => {
  return (
    <Box minH="100vh" pb="80px" bg="gray.50">
      <Navbar />
      <Container maxW="container.xl" py={4} px={4}>
        <Outlet />
      </Container>
      <BottomNav />
    </Box>
  );
};
