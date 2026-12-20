import { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Grid,
  Icon,
  Input,
  SimpleGrid,
  Text,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ExpenseFormData } from '../../types';
import { decimalsRule, useCurrency } from '../../context/CurrencyContext';
import { EXPENSE_CATEGORIES, getCategoryStyle } from '../../constants/categoryColors';
import Panel from '../ui/Panel';

interface ExpenseFormProps {
  initialData?: ExpenseFormData;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  isEditing?: boolean;
}

const ExpenseForm = ({ initialData, onSubmit, isEditing = false }: ExpenseFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const { option: selectedCurrency, fractionDigits, amountStep } = useCurrency();

  const defaultValues = (initialData || {
    amount: undefined,
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  }) as ExpenseFormData;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ExpenseFormData>({ defaultValues });

  const selectedCategory = watch('category');

  const handleFormSubmit = async (data: ExpenseFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit({ ...data, amount: Number(data.amount) });
      toast({
        title: isEditing ? 'Expense updated' : 'Expense added',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/expenses');
    } catch (error: any) {
      console.error('Form submission error:', error);
      toast({
        title: isEditing ? 'Could not update the expense' : 'Could not add the expense',
        description: error.message || 'Check your connection and try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box as="form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6} alignItems="start">
        <Panel>
          <FormControl isInvalid={!!errors.amount} mb={6}>
            <FormLabel htmlFor="amount">Amount</FormLabel>
            <Flex
              align="center"
              borderBottom="2px solid"
              borderColor={errors.amount ? 'red.400' : 'line'}
              _focusWithin={{ borderColor: 'brand.500' }}
              transition="border-color 0.15s"
              pb={1}
            >
              <Text fontFamily="heading" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={600} color="muted" mr={2}>
                {selectedCurrency.symbol}
              </Text>
              <Input
                id="amount"
                type="number"
                inputMode={fractionDigits === 0 ? 'numeric' : 'decimal'}
                step={amountStep}
                placeholder={(0).toFixed(fractionDigits)}
                variant="unstyled"
                className="num"
                fontFamily="heading"
                fontSize={{ base: '3xl', md: '5xl' }}
                fontWeight={700}
                letterSpacing="-0.03em"
                h="auto"
                autoFocus={!isEditing}
                {...register('amount', {
                  required: 'Enter an amount',
                  min: { value: amountStep, message: 'The amount must be more than 0' },
                  validate: decimalsRule(fractionDigits),
                })}
              />
            </Flex>
            <Text mt={2} fontSize="sm" color="muted">
              In {selectedCurrency.name}. You can change the currency from the dashboard, but saved amounts aren't converted.
            </Text>
            <FormErrorMessage>{errors.amount?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.description} mb={5}>
            <FormLabel htmlFor="description">What was it for?</FormLabel>
            <Textarea
              id="description"
              rows={3}
              placeholder="Groceries at the weekly market"
              {...register('description', { required: 'Add a short description' })}
            />
            <FormErrorMessage>{errors.description?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.date}>
            <FormLabel htmlFor="date">Date</FormLabel>
            <Input id="date" type="date" {...register('date', { required: 'Pick a date' })} />
            <FormErrorMessage>{errors.date?.message}</FormErrorMessage>
          </FormControl>
        </Panel>

        <Panel>
          <FormControl isInvalid={!!errors.category} as="fieldset">
            <FormLabel as="legend">Category</FormLabel>
            <input type="hidden" {...register('category', { required: 'Choose a category' })} />
            <SimpleGrid columns={{ base: 2, sm: 3, lg: 2, xl: 3 }} spacing={2.5} role="radiogroup" aria-label="Category">
              {EXPENSE_CATEGORIES.map((category) => {
                const style = getCategoryStyle(category);
                const active = selectedCategory === category;
                return (
                  <Flex
                    as="button"
                    type="button"
                    role="radio"
                    aria-checked={active}
                    key={category}
                    onClick={() => setValue('category', category, { shouldValidate: true, shouldDirty: true })}
                    direction="column"
                    align="flex-start"
                    gap={2}
                    p={3}
                    borderRadius="14px"
                    border="1.5px solid"
                    borderColor={active ? style.text : 'line'}
                    bg={active ? style.background : 'white'}
                    textAlign="left"
                    transition="border-color 0.15s, background 0.15s"
                    _hover={{ borderColor: active ? style.text : '#CDD2DF' }}
                    _focusVisible={{ boxShadow: 'outline', outline: 'none' }}
                  >
                    <Flex
                      boxSize={8}
                      borderRadius="10px"
                      align="center"
                      justify="center"
                      bg={active ? 'white' : style.background}
                      color={style.text}
                    >
                      <Icon as={style.icon} boxSize={4} strokeWidth={2.2} />
                    </Flex>
                    <Text fontSize="sm" fontWeight={600} color={active ? style.text : 'ink'}>
                      {category}
                    </Text>
                  </Flex>
                );
              })}
            </SimpleGrid>
            <FormErrorMessage>{errors.category?.message}</FormErrorMessage>
          </FormControl>
        </Panel>
      </Grid>

      <Flex
        mt={6}
        gap={3}
        justify="flex-end"
        direction={{ base: 'column-reverse', sm: 'row' }}
      >
        <Button variant="soft" onClick={() => navigate(-1)} isDisabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" colorScheme="brand" isLoading={isSubmitting} minW="160px">
          {isEditing ? 'Save changes' : 'Add expense'}
        </Button>
      </Flex>
    </Box>
  );
};

export default ExpenseForm;
