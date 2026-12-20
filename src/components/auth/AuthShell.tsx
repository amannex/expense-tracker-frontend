import { ReactNode } from 'react';
import { Box, Flex, Heading, Stack, Text } from '@chakra-ui/react';
import BrandMark from '../layout/BrandMark';
import CategoryIcon from '../ui/CategoryIcon';
import { getCategoryStyle } from '../../constants/categoryColors';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

// Illustrative sample shown beside the sign-in form, not real data.
const SAMPLE = [
  { category: 'Food', label: 'Lunch with the team', amount: '₹640' },
  { category: 'Transportation', label: 'Metro card top-up', amount: '₹500' },
  { category: 'Utilities', label: 'Electricity bill', amount: '₹1,820' },
];
const RIBBON = [
  { category: 'Housing', share: 42 },
  { category: 'Food', share: 23 },
  { category: 'Transportation', share: 14 },
  { category: 'Utilities', share: 12 },
  { category: 'Entertainment', share: 9 },
];

const SamplePreview = () => (
  <Box
    bg="white"
    color="ink"
    borderRadius="22px"
    p={6}
    w="full"
    maxW="380px"
    boxShadow="0 30px 60px -20px rgba(10, 14, 60, 0.55)"
    transform="rotate(-2deg)"
    aria-hidden
  >
    <Text fontSize="sm" color="muted">
      Spent this month
    </Text>
    <Text fontFamily="heading" fontWeight={700} fontSize="4xl" letterSpacing="-0.04em" className="num" lineHeight="1.1">
      ₹18,420
    </Text>
    <Flex h="10px" borderRadius="full" overflow="hidden" gap="2px" mt={4} mb={5}>
      {RIBBON.map((r) => (
        <Box key={r.category} flexGrow={r.share} bg={getCategoryStyle(r.category).solid} />
      ))}
    </Flex>
    <Stack spacing={3}>
      {SAMPLE.map((s) => (
        <Flex key={s.label} align="center" gap={3}>
          <CategoryIcon category={s.category} size={9} />
          <Box flex={1}>
            <Text fontSize="sm" fontWeight={600}>
              {s.label}
            </Text>
            <Text fontSize="xs" color="muted">
              {s.category}
            </Text>
          </Box>
          <Text fontSize="sm" fontWeight={600} className="num">
            −{s.amount}
          </Text>
        </Flex>
      ))}
    </Stack>
  </Box>
);

const AuthShell = ({ title, subtitle, children }: AuthShellProps) => (
  <Flex minH="100vh" bg="canvas">
    <Flex
      display={{ base: 'none', lg: 'flex' }}
      w="46%"
      maxW="640px"
      bg="brand.800"
      color="white"
      direction="column"
      justify="space-between"
      p={12}
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        bottom="-160px"
        left="-120px"
        boxSize="440px"
        borderRadius="full"
        bg="brand.500"
        opacity={0.5}
        filter="blur(80px)"
        pointerEvents="none"
      />
      <Box position="relative">
        <BrandMark inverted />
      </Box>
      <Flex position="relative" justify="center" py={10}>
        <SamplePreview />
      </Flex>
      <Box position="relative" maxW="420px">
        <Heading as="p" color="white" fontSize="3xl" lineHeight="1.15" letterSpacing="-0.03em">
          See where your money goes, one day at a time.
        </Heading>
        <Text mt={3} color="whiteAlpha.800">
          Log expenses in seconds, set a monthly budget and watch each category on a single bar.
        </Text>
      </Box>
    </Flex>

    <Flex flex={1} align="center" justify="center" px={{ base: 5, md: 10 }} py={12}>
      <Box w="full" maxW="400px">
        <Box display={{ base: 'block', lg: 'none' }} mb={10}>
          <BrandMark />
        </Box>
        <Heading as="h1" fontSize={{ base: '3xl', md: '4xl' }} lineHeight="1.1">
          {title}
        </Heading>
        <Text color="muted" mt={2} mb={8}>
          {subtitle}
        </Text>
        {children}
      </Box>
    </Flex>
  </Flex>
);

export default AuthShell;
