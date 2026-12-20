import { Flex, Icon, Text } from '@chakra-ui/react';
import { Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

const BrandMark = ({ inverted = false }: { inverted?: boolean }) => (
  <Flex as={Link} to="/" align="center" gap={2.5} _focusVisible={{ boxShadow: 'outline', borderRadius: 'md' }}>
    <Flex
      boxSize={9}
      borderRadius="11px"
      bg={inverted ? 'white' : 'brand.500'}
      color={inverted ? 'brand.500' : 'white'}
      align="center"
      justify="center"
      transform="rotate(-6deg)"
    >
      <Icon as={Wallet} boxSize={5} strokeWidth={2.2} />
    </Flex>
    <Text
      fontFamily="heading"
      fontWeight={700}
      fontSize="lg"
      letterSpacing="-0.02em"
      color={inverted ? 'white' : 'ink'}
    >
      Expense Tracker
    </Text>
  </Flex>
);

export default BrandMark;
