import { Box, BoxProps, Flex, Heading } from '@chakra-ui/react';
import { ReactNode } from 'react';

interface PanelProps extends BoxProps {
  title?: string;
  action?: ReactNode;
}

const Panel = ({ title, action, children, ...rest }: PanelProps) => (
  <Box
    bg="white"
    borderRadius="panel"
    border="1px solid"
    borderColor="line"
    boxShadow="panel"
    p={{ base: 5, md: 6 }}
    {...rest}
  >
    {(title || action) && (
      <Flex justify="space-between" align="center" mb={5} gap={3}>
        {title && (
          <Heading as="h2" fontSize="lg">
            {title}
          </Heading>
        )}
        {action}
      </Flex>
    )}
    {children}
  </Box>
);

export default Panel;
