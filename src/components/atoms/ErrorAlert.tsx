import { Alert, AlertIcon, AlertTitle, AlertDescription, Box } from '@chakra-ui/react';
import type { ApiError } from '@/types';

interface ErrorAlertProps {
  error: ApiError | Error | unknown;
  title?: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, title }) => {
  let message = 'Bir hata oluştu';
  let statusCode: number | undefined;

  if (error && typeof error === 'object' && 'message' in error) {
    message = (error as ApiError).message || message;
    statusCode = (error as ApiError).statusCode;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <Alert status="error" borderRadius="md" mb={4}>
      <AlertIcon />
      <Box flex="1">
        {title && <AlertTitle>{title}</AlertTitle>}
        <AlertDescription display="block">
          {message}
          {statusCode && (
            <Box as="span" color="gray.500" fontSize="sm" ml={2}>
              (Kod: {statusCode})
            </Box>
          )}
        </AlertDescription>
      </Box>
    </Alert>
  );
};
