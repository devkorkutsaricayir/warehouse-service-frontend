import { Spinner, Center, Box } from '@chakra-ui/react';

interface LoadingSpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullScreen?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'xl',
  fullScreen = false,
}) => {
  const content = (
    <Spinner
      thickness="4px"
      speed="0.65s"
      emptyColor="gray.200"
      color="brand.500"
      size={size}
    />
  );

  if (fullScreen) {
    return (
      <Center h="100vh" w="100vw">
        {content}
      </Center>
    );
  }

  return (
    <Box py={8}>
      <Center>{content}</Center>
    </Box>
  );
};
