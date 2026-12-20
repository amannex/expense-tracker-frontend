import { expenseService } from '../services/api';
import ExpenseForm from '../components/expenses/ExpenseForm';
import PageHeader from '../components/ui/PageHeader';
import { ExpenseFormData } from '../types';

const AddExpense = () => {
  const handleAddExpense = async (data: ExpenseFormData) => {
    await expenseService.create(data);
  };

  return (
    <>
      <PageHeader title="Add expense" subtitle="Log what you spent so your monthly totals stay accurate." />
      <ExpenseForm onSubmit={handleAddExpense} />
    </>
  );
};

export default AddExpense;
