import { Box, Flex, Heading, Text } from '@chakra-ui/react';
import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

const PageHeader = ({ title, subtitle, actions }: PageHeaderProps) => (
  <Flex
    justify="space-between"
    align={{ base: 'flex-start', md: 'flex-end' }}
    direction={{ base: 'column', md: 'row' }}
    gap={4}
    mb={{ base: 6, md: 8 }}
  >
    <Box>
      <Heading as="h1" fontSize={{ base: '3xl', md: '4xl' }} lineHeight="1.05">
        {title}
      </Heading>
      {subtitle && (
        <Text mt={2} color="muted" fontSize="md">
          {subtitle}
        </Text>
      )}
    </Box>
    {actions && (
      <Flex gap={3} align="center" flexWrap="wrap">
        {actions}
      </Flex>
    )}
  </Flex>
);

export default PageHeader;
