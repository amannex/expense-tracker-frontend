import { Button, Flex, Heading, Icon, Text } from '@chakra-ui/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <Flex minH="100vh" align="center" justify="center" bg="canvas" px={6}>
    <Flex direction="column" align="center" textAlign="center" maxW="420px">
      <Heading as="p" fontSize={{ base: '96px', md: '140px' }} lineHeight="1" color="brand.500" letterSpacing="-0.06em">
        404
      </Heading>
      <Heading as="h1" fontSize="2xl" mt={4}>
        This page doesn’t exist
      </Heading>
      <Text color="muted" mt={2}>
        The link may be old or mistyped. Your expenses are safe on the dashboard.
      </Text>
      <Button as={Link} to="/" colorScheme="brand" mt={8} leftIcon={<Icon as={ArrowLeft} boxSize={4} />}>
        Go to dashboard
      </Button>
    </Flex>
  </Flex>
);

export default NotFound;
