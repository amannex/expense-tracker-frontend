import { Box, Flex, Stack, Text } from '@chakra-ui/react';
import { Expense } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { sumAmounts } from '../../utils/expenses';
import CategoryIcon from '../ui/CategoryIcon';
import Panel from '../ui/Panel';

const Row = ({ label, value, hint }: { label: string; value: string; hint?: React.ReactNode }) => (
  <Box>
    <Text fontSize="sm" color="muted">
      {label}
    </Text>
    <Text className="num" fontFamily="heading" fontWeight={700} fontSize="2xl" letterSpacing="-0.02em" lineHeight="1.2">
      {value}
    </Text>
    {hint}
  </Box>
);

const MonthStats = ({ expenses }: { expenses: Expense[] }) => {
  const { formatCurrency } = useCurrency();
  const total = sumAmounts(expenses);
  const average = expenses.length ? total / expenses.length : 0;
  const biggest = expenses.reduce<Expense | null>(
    (max, e) => (max === null || Number(e.amount) > Number(max.amount) ? e : max),
    null,
  );

  return (
    <Panel title="This month" h="full">
      <Stack spacing={5} divider={<Box borderTop="1px solid" borderColor="line" />}>
        <Row label="Expenses logged" value={String(expenses.length)} />
        <Row label="Average expense" value={formatCurrency(average)} />
        <Row
          label="Largest expense"
          value={biggest ? formatCurrency(Number(biggest.amount)) : formatCurrency(0)}
          hint={
            biggest && (
              <Flex align="center" gap={2} mt={1.5}>
                <CategoryIcon category={biggest.category} size={6} />
                <Text fontSize="sm" color="muted" noOfLines={1}>
                  {biggest.description}
                </Text>
              </Flex>
            )
          }
        />
      </Stack>
    </Panel>
  );
};

export default MonthStats;
