import { Box, Flex, Stack, Text } from '@chakra-ui/react';
import { Expense } from '../../types';
import { getCategoryStyle } from '../../constants/categoryColors';
import { useCurrency } from '../../context/CurrencyContext';
import { sumAmounts, totalsByCategory } from '../../utils/expenses';
import CategoryIcon from '../ui/CategoryIcon';
import Panel from '../ui/Panel';

const CategoryBreakdown = ({ expenses }: { expenses: Expense[] }) => {
  const { formatCurrency } = useCurrency();
  const total = sumAmounts(expenses);
  const categories = totalsByCategory(expenses);

  return (
    <Panel title="Where it went" h="full">
      {categories.length === 0 ? (
        <Text color="muted" fontSize="sm">
          Add an expense this month to see how your spending splits across categories.
        </Text>
      ) : (
        <Stack spacing={4}>
          {categories.map((c) => {
            const pct = total > 0 ? (c.amount / total) * 100 : 0;
            return (
              <Flex key={c.name} align="center" gap={3}>
                <CategoryIcon category={c.name} size={9} />
                <Box flex={1} minW={0}>
                  <Flex justify="space-between" align="baseline" mb={1.5} gap={2}>
                    <Text fontSize="sm" fontWeight={600} noOfLines={1}>
                      {c.name}
                    </Text>
                    <Text fontSize="sm" className="num" fontWeight={600}>
                      {formatCurrency(c.amount)}
                    </Text>
                  </Flex>
                  <Flex align="center" gap={2}>
                    <Box flex={1} h="6px" bg="#EEF0F5" borderRadius="full" overflow="hidden">
                      <Box h="full" w={`${pct}%`} bg={getCategoryStyle(c.name).solid} borderRadius="full" />
                    </Box>
                    <Text fontSize="xs" color="muted" className="num" w="34px" textAlign="right">
                      {pct.toFixed(0)}%
                    </Text>
                  </Flex>
                </Box>
              </Flex>
            );
          })}
        </Stack>
      )}
    </Panel>
  );
};

export default CategoryBreakdown;
