import { useEffect, useState } from 'react';
import { Button, Icon, Text, useToast } from '@chakra-ui/react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ExpenseFilters from '../components/expenses/ExpenseFilters';
import ExpenseListComponent from '../components/expenses/ExpenseList';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import { expenseService } from '../services/api';
import { Expense, ExpenseFilters as FilterType } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { sumAmounts } from '../utils/expenses';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toast = useToast();
  const { formatCurrency } = useCurrency();

  const showError = (title: string, error: any) =>
    toast({
      title,
      description: error?.message || 'Check your connection and try again.',
      status: 'error',
      duration: 5000,
      isClosable: true,
    });

  useEffect(() => {
    handleFilter({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id: string) => {
    await expenseService.delete(id);
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  };

  const handleFilter = async (filters: FilterType) => {
    setIsLoading(true);
    try {
      let response;
      if (filters.category && filters.startDate && filters.endDate) {
        response = await expenseService.getByCategoryAndDateRange(filters.category, filters.startDate, filters.endDate);
      } else if (filters.startDate && filters.endDate) {
        response = await expenseService.getByDateRange(filters.startDate, filters.endDate);
      } else if (filters.category && filters.date) {
        response = await expenseService.getByCategory(filters.category, filters.date);
      } else if (filters.date) {
        response = await expenseService.getByDate(filters.date);
      } else {
        response = await expenseService.getAll();
      }
      setExpenses(response.data);
    } catch (error: any) {
      console.error('Error loading expenses:', error);
      showError('Could not load expenses', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Expenses"
        subtitle={
          isLoading ? 'Loading…' : (
            <>
              {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'} totalling{' '}
              <Text as="span" className="num" color="ink" fontWeight={600}>
                {formatCurrency(sumAmounts(expenses))}
              </Text>
            </>
          )
        }
        actions={
          <Button as={Link} to="/expenses/add" colorScheme="brand" leftIcon={<Icon as={Plus} boxSize={4} />}>
            Add expense
          </Button>
        }
      />

      <ExpenseFilters onFilter={handleFilter} />

      <Panel>
        <ExpenseListComponent expenses={expenses} onDelete={handleDelete} isLoading={isLoading} grouped />
      </Panel>
    </>
  );
};

export default ExpenseList;
