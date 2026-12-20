import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
} from '@chakra-ui/react';
import { ExpenseFilters as FilterType } from '../../types';
import { EXPENSE_CATEGORIES } from '../../constants/categoryColors';

interface ExpenseFiltersProps {
  onFilter: (filters: FilterType) => void;
}

type FilterMode = 'all' | 'date' | 'dateRange' | 'category' | 'categoryDate';

const MODES: { value: FilterMode; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'date', label: 'One day' },
  { value: 'dateRange', label: 'Date range' },
  { value: 'category', label: 'Category on a day' },
  { value: 'categoryDate', label: 'Category in a range' },
];

const today = () => new Date().toISOString().split('T')[0];

const ExpenseFilters = ({ onFilter }: ExpenseFiltersProps) => {
  const [mode, setMode] = useState<FilterMode>('all');
  const [date, setDate] = useState(today());
  const [startDate, setStartDate] = useState(today());
  const [endDate, setEndDate] = useState(today());
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);

  const changeMode = (next: FilterMode) => {
    setMode(next);
    if (next === 'all') onFilter({});
  };

  const apply = () => {
    switch (mode) {
      case 'date':
        onFilter({ date });
        break;
      case 'dateRange':
        onFilter({ startDate, endDate });
        break;
      case 'category':
        onFilter({ category, date });
        break;
      case 'categoryDate':
        onFilter({ category, startDate, endDate });
        break;
      default:
        onFilter({});
    }
  };

  const showDay = mode === 'date' || mode === 'category';
  const showRange = mode === 'dateRange' || mode === 'categoryDate';
  const showCategory = mode === 'category' || mode === 'categoryDate';

  return (
    <Box mb={6}>
      <Flex
        role="radiogroup"
        aria-label="Filter expenses"
        bg="white"
        border="1px solid"
        borderColor="line"
        borderRadius="14px"
        p={1}
        gap={1}
        overflowX="auto"
        w={{ base: 'full', md: 'fit-content' }}
      >
        {MODES.map((m) => {
          const active = m.value === mode;
          return (
            <Button
              key={m.value}
              role="radio"
              aria-checked={active}
              size="sm"
              flexShrink={0}
              borderRadius="10px"
              fontWeight={active ? 600 : 500}
              bg={active ? 'ink' : 'transparent'}
              color={active ? 'white' : 'muted'}
              _hover={{ bg: active ? 'ink' : '#F3F4F8', color: active ? 'white' : 'ink' }}
              _active={{ bg: active ? 'ink' : '#ECEEF4' }}
              onClick={() => changeMode(m.value)}
            >
              {m.label}
            </Button>
          );
        })}
      </Flex>

      {mode !== 'all' && (
        <Flex
          as="form"
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            apply();
          }}
          mt={3}
          gap={3}
          align={{ base: 'stretch', md: 'flex-end' }}
          direction={{ base: 'column', md: 'row' }}
        >
          <SimpleGrid flex={1} columns={{ base: 1, sm: showRange && showCategory ? 3 : showRange || showCategory ? 2 : 1 }} spacing={3} maxW={{ md: '720px' }}>
            {showDay && (
              <FormControl>
                <FormLabel>Day</FormLabel>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </FormControl>
            )}
            {showRange && (
              <>
                <FormControl>
                  <FormLabel>From</FormLabel>
                  <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </FormControl>
                <FormControl>
                  <FormLabel>To</FormLabel>
                  <Input type="date" value={endDate} min={startDate} onChange={(e) => setEndDate(e.target.value)} />
                </FormControl>
              </>
            )}
            {showCategory && (
              <FormControl>
                <FormLabel>Category</FormLabel>
                <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </FormControl>
            )}
          </SimpleGrid>
          <Button type="submit" colorScheme="brand">
            Show expenses
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default ExpenseFilters;
