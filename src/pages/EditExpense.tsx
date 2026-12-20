import { useState, useEffect } from 'react';
import { Grid, Skeleton, useToast } from '@chakra-ui/react';
import PageHeader from '../components/ui/PageHeader';
import { useParams, useNavigate } from 'react-router-dom';
import { expenseService } from '../services/api';
import ExpenseForm from '../components/expenses/ExpenseForm';
import { ExpenseFormData, Expense } from '../types';
import { useAuth } from '../context/AuthContext';

const EditExpense = () => {
  const { id } = useParams<{ id: string }>();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const toast = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  useEffect(() => {
    if (!id) return;
    
    const fetchExpense = async () => {
      setIsLoading(true);
      try {
        const response = await expenseService.getById(id);
        setExpense(response.data);
      } catch (error: any) {
        console.error('Error fetching expense:', error);
        toast({
          title: 'Could not load this expense',
          description: error.message || 'Something went wrong',
          status: 'error',
          duration: 5000,
          isClosable: true,
        });
        navigate('/expenses');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchExpense();
  }, [id, toast, navigate]);
  
  const handleUpdateExpense = async (data: ExpenseFormData) => {
    if (!id) return Promise.reject(new Error('No expense ID provided'));
    
    try {
      await expenseService.update(id, data);
      return Promise.resolve();
    } catch (error: any) {
      console.error('Error updating expense:', error);
      return Promise.reject(error);
    }
  };
  
  if (isLoading) {
    return (
      <>
        <PageHeader title="Edit expense" />
        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
          <Skeleton height="360px" borderRadius="20px" />
          <Skeleton height="360px" borderRadius="20px" />
        </Grid>
      </>
    );
  }
  
  if (!expense) {
    return null;
  }
  
  const formData: ExpenseFormData = {
    amount: expense.amount,
    category: expense.category,
    date: expense.date,
    description: expense.description,
    user_id: user?.id || '',
  };
  
  return (
    <>
      <PageHeader title="Edit expense" subtitle={expense.description} />
      <ExpenseForm
        initialData={formData}
        onSubmit={handleUpdateExpense}
        isEditing={true}
      />
    </>
  );
};

export default EditExpense;