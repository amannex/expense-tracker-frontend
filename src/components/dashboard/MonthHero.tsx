import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  Heading,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Skeleton,
  Stack,
  Text,
  Tooltip,
  useDisclosure,
} from '@chakra-ui/react';
import { ArrowDownRight, ArrowUpRight, Pencil } from 'lucide-react';
import dayjs from 'dayjs';
import { Expense } from '../../types';
import { getCategoryStyle } from '../../constants/categoryColors';
import { decimalsRule, useCurrency } from '../../context/CurrencyContext';
import { sumAmounts, totalsByCategory } from '../../utils/expenses';

interface MonthHeroProps {
  thisMonth: Expense[];
  lastMonthTotal: number;
  budget: number;
  onBudgetChange: (value: number) => void;
  isLoading: boolean;
}

const BudgetEditor = ({ budget, onSave }: { budget: number; onSave: (v: number) => void }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [value, setValue] = useState(String(budget));
  const { option, fractionDigits, amountStep } = useCurrency();
  const symbol = option.symbol;
  const decimalsError = value ? decimalsRule(fractionDigits)(value) : true;

  const save = () => {
    const next = Number(value);
    if (next > 0 && decimalsError === true) {
      onSave(next);
      onClose();
    }
  };

  return (
    <Popover isOpen={isOpen} onOpen={() => { setValue(String(budget)); onOpen(); }} onClose={onClose} placement="bottom-end">
      <PopoverTrigger>
        <Button
          size="xs"
          variant="ghost"
          color="whiteAlpha.800"
          _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
          leftIcon={<Icon as={Pencil} boxSize={3} />}
        >
          Edit
        </Button>
      </PopoverTrigger>
      <PopoverContent w="260px" borderRadius="14px" borderColor="line" boxShadow="panel" color="ink">
        <PopoverArrow />
        <PopoverBody p={4}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <Text fontSize="sm" fontWeight={600} mb={2}>
              Monthly budget
            </Text>
            <InputGroup size="sm" mb={3}>
              <InputLeftElement pointerEvents="none" color="muted">
                {symbol}
              </InputLeftElement>
              <Input
                type="number"
                min={1}
                step={amountStep}
                isInvalid={decimalsError !== true}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoFocus
                aria-label="Monthly budget"
              />
            </InputGroup>
            {decimalsError !== true && (
              <Text fontSize="xs" color="red.500" mt={-2} mb={3}>
                {decimalsError}
              </Text>
            )}
            <Button type="submit" colorScheme="brand" size="sm" w="full">
              Save budget
            </Button>
          </form>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
};

const MonthHero = ({ thisMonth, lastMonthTotal, budget, onBudgetChange, isLoading }: MonthHeroProps) => {
  const { formatCurrency } = useCurrency();
  const total = sumAmounts(thisMonth);
  const categories = totalsByCategory(thisMonth);
  const used = budget > 0 ? total / budget : 0;
  const over = total > budget;
  const change = lastMonthTotal > 0 ? ((total - lastMonthTotal) / lastMonthTotal) * 100 : null;
  const monthName = dayjs().format('MMMM');
  const daysLeft = dayjs().endOf('month').diff(dayjs(), 'day');

  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="24px"
      bg="brand.800"
      color="white"
      px={{ base: 5, md: 8 }}
      pt={{ base: 6, md: 8 }}
      pb={{ base: 5, md: 7 }}
      mb={6}
    >
      {/* soft light in the corner, purely ambient */}
      <Box
        position="absolute"
        top="-120px"
        right="-80px"
        boxSize="360px"
        borderRadius="full"
        bg="brand.500"
        opacity={0.45}
        filter="blur(60px)"
        pointerEvents="none"
      />

      <Flex
        position="relative"
        direction={{ base: 'column', lg: 'row' }}
        justify="space-between"
        gap={{ base: 6, lg: 10 }}
      >
        <Box>
          <Text color="whiteAlpha.800" fontWeight={500}>
            Spent in {monthName}
          </Text>
          <Skeleton isLoaded={!isLoading} startColor="whiteAlpha.200" endColor="whiteAlpha.400" borderRadius="lg" mt={1}>
            <Heading
              as="p"
              className="num"
              color="white"
              fontSize={{ base: '44px', md: '64px' }}
              lineHeight="1"
              letterSpacing="-0.04em"
              fontWeight={700}
            >
              {formatCurrency(total)}
            </Heading>
          </Skeleton>
          {!isLoading && (
            <Flex mt={3} align="center" gap={2} color="whiteAlpha.800" fontSize="sm" flexWrap="wrap">
              {change !== null ? (
                <Flex
                  align="center"
                  gap={1}
                  px={2}
                  py={0.5}
                  borderRadius="full"
                  bg={change > 0 ? 'rgba(255, 140, 120, 0.18)' : 'rgba(110, 231, 183, 0.18)'}
                  color={change > 0 ? '#FFB4A6' : '#86EFC4'}
                  fontWeight={600}
                >
                  <Icon as={change > 0 ? ArrowUpRight : ArrowDownRight} boxSize={3.5} />
                  <Text className="num">{Math.abs(change).toFixed(0)}%</Text>
                </Flex>
              ) : null}
              <Text>
                {change !== null
                  ? `compared with ${formatCurrency(lastMonthTotal)} last month`
                  : `${thisMonth.length} ${thisMonth.length === 1 ? 'expense' : 'expenses'} so far`}
              </Text>
            </Flex>
          )}
        </Box>

        <Box
          minW={{ lg: '300px' }}
          bg="whiteAlpha.100"
          border="1px solid"
          borderColor="whiteAlpha.200"
          borderRadius="18px"
          p={4}
          alignSelf={{ lg: 'flex-start' }}
        >
          <Flex justify="space-between" align="center" mb={1}>
            <Text fontSize="sm" color="whiteAlpha.800">
              Budget {formatCurrency(budget)}
            </Text>
            <BudgetEditor budget={budget} onSave={onBudgetChange} />
          </Flex>
          <Text className="num" fontSize="xl" fontWeight={700} fontFamily="heading" letterSpacing="-0.02em">
            {over ? `${formatCurrency(total - budget)} over` : `${formatCurrency(budget - total)} left`}
          </Text>
          <Box mt={3} h="8px" borderRadius="full" bg="whiteAlpha.200" overflow="hidden">
            <Box
              h="full"
              w={`${Math.min(used * 100, 100)}%`}
              borderRadius="full"
              bg={over ? '#FF8C78' : used > 0.85 ? '#FCD34D' : '#86EFC4'}
              transition="width 0.6s ease"
            />
          </Box>
          <Text mt={2} fontSize="xs" color="whiteAlpha.700">
            {Math.round(used * 100)}% used · {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left this month
          </Text>
        </Box>
      </Flex>

      {/* The spending ribbon: one bar, segmented by category */}
      <Box position="relative" mt={{ base: 6, md: 8 }}>
        <Flex h="14px" borderRadius="full" overflow="hidden" bg="whiteAlpha.200" gap="2px">
          {categories.map((c) => (
            <Tooltip key={c.name} label={`${c.name}: ${formatCurrency(c.amount)}`} hasArrow>
              <Box
                h="full"
                flexGrow={c.amount}
                flexBasis={0}
                minW="6px"
                bg={getCategoryStyle(c.name).solid}
              />
            </Tooltip>
          ))}
        </Flex>
        <Stack direction="row" spacing={4} mt={3} flexWrap="wrap" rowGap={2}>
          {categories.length === 0 && !isLoading && (
            <Text fontSize="sm" color="whiteAlpha.700">
              Nothing spent yet this month. Each category you spend in will show up on this bar.
            </Text>
          )}
          {categories.slice(0, 6).map((c) => (
            <Flex key={c.name} align="center" gap={2} fontSize="sm">
              <Box boxSize="8px" borderRadius="full" bg={getCategoryStyle(c.name).solid} />
              <Text color="whiteAlpha.900">{c.name}</Text>
              <Text color="whiteAlpha.600" className="num">
                {total > 0 ? Math.round((c.amount / total) * 100) : 0}%
              </Text>
            </Flex>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default MonthHero;
