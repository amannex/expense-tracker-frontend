import { useEffect, useState } from 'react';
import { Button, Grid, GridItem, Icon, useToast } from '@chakra-ui/react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import MonthHero from '../components/dashboard/MonthHero';
import SpendingTrend from '../components/dashboard/SpendingTrend';
import MonthStats from '../components/dashboard/MonthStats';
import CategoryBreakdown from '../components/dashboard/CategoryBreakdown';
import ExpenseList from '../components/expenses/ExpenseList';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import CurrencyMenu from '../components/ui/CurrencyMenu';
import TelegramConnect from '../components/telegram/TelegramConnect';
import { expenseService } from '../services/api';
import { Expense } from '../types';
import { useAuth } from '../context/AuthContext';
import { inMonth, sortByDateDesc, sumAmounts } from '../utils/expenses';
import { useBudget } from '../utils/useBudget';

const greeting = () => {
  const hour = dayjs().hour();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const Dashboard = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const toast = useToast();
  const { user } = useAuth();
  const { budget, setBudget } = useBudget();

  const fetchExpenses = async () => {
    try {
      const response = await expenseService.getAll();
      setExpenses(response.data);
    } catch (error: any) {
      console.error('Error fetching expenses:', error);
      toast({
        title: 'Could not load expenses',
        description: error.message || 'Check your connection and reload the page.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id: string) => {
    await expenseService.delete(id);
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  };

  const now = dayjs();
  const thisMonth = expenses.filter((e) => inMonth(e, now));
  const lastMonthTotal = sumAmounts(expenses.filter((e) => inMonth(e, now.subtract(1, 'month'))));
  const recent = sortByDateDesc(expenses).slice(0, 6);

  return (
    <>
      <PageHeader
        title={`${greeting()}${user?.username ? `, ${user.username}` : ''}`}
        subtitle={now.format('dddd, D MMMM YYYY')}
        actions={
          <>
            <CurrencyMenu />
            <TelegramConnect />
            <Button as={Link} to="/expenses/add" colorScheme="brand" leftIcon={<Icon as={Plus} boxSize={4} />}>
              Add expense
            </Button>
          </>
        }
      />

      <MonthHero
        thisMonth={thisMonth}
        lastMonthTotal={lastMonthTotal}
        budget={budget}
        onBudgetChange={setBudget}
        isLoading={isLoading}
      />

      <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6} mb={6}>
        <GridItem minW={0}>
          <SpendingTrend expenses={expenses} />
        </GridItem>
        <GridItem minW={0}>
          <MonthStats expenses={thisMonth} />
        </GridItem>
      </Grid>

      <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
        <GridItem minW={0}>
          <Panel
            title="Recent expenses"
            action={
              expenses.length > 0 && (
                <Button as={Link} to="/expenses" variant="ghost" size="sm" color="brand.600">
                  See all
                </Button>
              )
            }
          >
            <ExpenseList expenses={recent} onDelete={handleDelete} isLoading={isLoading} />
          </Panel>
        </GridItem>
        <GridItem minW={0}>
          <CategoryBreakdown expenses={thisMonth} />
        </GridItem>
      </Grid>

    </>
  );
};

export default Dashboard;
