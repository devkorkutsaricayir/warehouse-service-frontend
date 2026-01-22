import { Box, Heading, Text, HStack, IconButton } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backUrl?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  showBackButton = false,
  backUrl,
  actions,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backUrl) {
      navigate(backUrl);
    } else {
      navigate(-1);
    }
  };

  return (
    <Box mb={6}>
      <HStack spacing={4} align="center" mb={subtitle ? 2 : 0}>
        {showBackButton && (
          <IconButton
            aria-label="Geri"
            icon={<FaArrowLeft />}
            onClick={handleBack}
            size="lg"
            variant="ghost"
          />
        )}
        <Heading as="h1" size="xl" flex="1">
          {title}
        </Heading>
        {actions && <Box>{actions}</Box>}
      </HStack>
      {subtitle && (
        <Text color="gray.600" fontSize="md" ml={showBackButton ? 12 : 0}>
          {subtitle}
        </Text>
      )}
    </Box>
  );
};
