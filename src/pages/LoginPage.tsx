import { useState } from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  Alert,
  AlertIcon,
  Text,
} from '@chakra-ui/react';
import { useAuth } from '@/store/authContext';
import { useNavigate } from 'react-router-dom';
import type { LoginRequest } from '@/types';

export const LoginPage: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginRequest>({
    username: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (err) {
      const errorMessage = err && typeof err === 'object' && 'message' in err
        ? (err as { message: string }).message
        : 'Giriş başarısız. Lütfen kullanıcı adı ve şifrenizi kontrol edin.';
      setError(errorMessage);
    }
  };

  return (
    <Box minH="100vh" bg="brand.50" display="flex" alignItems="center" justifyContent="center" p={4}>
      <Container maxW="md">
        <VStack spacing={6} bg="white" p={8} borderRadius="lg" boxShadow="lg">
          <Heading size="xl" color="brand.500" textAlign="center">
            Depo Otomasyonu
          </Heading>
          <Text color="gray.600" textAlign="center" fontSize="sm">
            LOGO Entegrasyonlu Depo Yönetim Sistemi
          </Text>

          <Box as="form" onSubmit={handleSubmit} w="100%">
            <VStack spacing={4}>
              {error && (
                <Alert status="error" borderRadius="md" w="100%">
                  <AlertIcon />
                  {error}
                </Alert>
              )}

              <FormControl isRequired>
                <FormLabel>Kullanıcı Adı</FormLabel>
                <Input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  size="lg"
                  autoFocus
                  autoComplete="username"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Şifre</FormLabel>
                <Input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  size="lg"
                  autoComplete="current-password"
                />
              </FormControl>

              <Button
                type="submit"
                colorScheme="brand"
                size="xl"
                w="100%"
                isLoading={isLoading}
                loadingText="Giriş yapılıyor..."
              >
                Giriş Yap
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};
