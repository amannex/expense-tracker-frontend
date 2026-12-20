import { Box, Flex, Text, Tooltip } from '@chakra-ui/react';
import dayjs from 'dayjs';
import { Expense } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { inMonth, sumAmounts } from '../../utils/expenses';
import Panel from '../ui/Panel';

const MONTHS = 6;

const SpendingTrend = ({ expenses }: { expenses: Expense[] }) => {
  const { formatCurrency } = useCurrency();
  const months = Array.from({ length: MONTHS }, (_, i) => dayjs().subtract(MONTHS - 1 - i, 'month'));
  const totals = months.map((m) => sumAmounts(expenses.filter((e) => inMonth(e, m))));
  const max = Math.max(...totals, 1);
  const average = totals.reduce((a, b) => a + b, 0) / MONTHS;

  return (
    <Panel
      h="full"
      display="flex"
      flexDirection="column"
      title="Last six months"
      action={
        <Text fontSize="sm" color="muted">
          Avg <Text as="span" className="num" color="ink" fontWeight={600}>{formatCurrency(average)}</Text> / month
        </Text>
      }
    >
      <Flex direction="column" flex={1} minH="180px">
        <Flex flex={1} align="stretch" gap={{ base: 2, md: 4 }} position="relative">
          {average > 0 && (
            <Box
              position="absolute"
              left={0}
              right={0}
              bottom={`${(average / max) * 100}%`}
              borderTop="1px dashed"
              borderColor="#C9CEDC"
              pointerEvents="none"
            />
          )}
          {months.map((m, i) => {
            const isCurrent = i === MONTHS - 1;
            return (
              <Flex key={m.format('YYYY-MM')} flex={1} align="flex-end" justify="center">
                <Tooltip label={formatCurrency(totals[i])} hasArrow placement="top">
                  <Box
                    w="full"
                    maxW="56px"
                    h={`${Math.max((totals[i] / max) * 100, 2)}%`}
                    borderRadius="10px"
                    bg={isCurrent ? 'brand.500' : '#DCE0F5'}
                    transition="height 0.5s ease"
                    tabIndex={0}
                    aria-label={`${m.format('MMMM')}: ${formatCurrency(totals[i])}`}
                    _focusVisible={{ boxShadow: 'outline' }}
                  />
                </Tooltip>
              </Flex>
            );
          })}
        </Flex>
        <Flex gap={{ base: 2, md: 4 }} mt={2}>
          {months.map((m, i) => (
            <Text
              key={m.format('YYYY-MM')}
              flex={1}
              textAlign="center"
              fontSize="xs"
              fontWeight={i === MONTHS - 1 ? 700 : 500}
              color={i === MONTHS - 1 ? 'ink' : 'muted'}
            >
              {m.format('MMM')}
            </Text>
          ))}
        </Flex>
      </Flex>
    </Panel>
  );
};

export default SpendingTrend;
