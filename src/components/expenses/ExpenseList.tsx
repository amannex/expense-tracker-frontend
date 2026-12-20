import { useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Flex,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Skeleton,
  Stack,
  Text,
  useToast,
} from '@chakra-ui/react';
import { MoreHorizontal, Pencil, Plus, ReceiptText, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { Expense } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { dayLabel, groupByDay, sortByDateDesc } from '../../utils/expenses';
import CategoryIcon from '../ui/CategoryIcon';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
  /** Group rows under day headings with a daily total (passbook style). */
  grouped?: boolean;
}

const ExpenseRow = ({
  expense,
  showDate,
  onRequestDelete,
}: {
  expense: Expense;
  showDate: boolean;
  onRequestDelete: (expense: Expense) => void;
}) => {
  const { formatCurrency } = useCurrency();

  return (
    <Flex
      align="center"
      gap={{ base: 3, md: 4 }}
      py={3}
      px={{ base: 2, md: 3 }}
      mx={{ base: -2, md: -3 }}
      borderRadius="14px"
      _hover={{ bg: '#F7F8FB' }}
      role="group"
    >
      <CategoryIcon category={expense.category} />
      <Box flex={1} minW={0}>
        <Text fontWeight={600} noOfLines={1}>
          {expense.description}
        </Text>
        <Text fontSize="sm" color="muted" noOfLines={1}>
          {expense.category}
          {showDate && ` · ${dayLabel(expense.date)}`}
        </Text>
      </Box>
      <Text className="num" fontWeight={600} textAlign="right" whiteSpace="nowrap">
        −{formatCurrency(Number(expense.amount))}
      </Text>
      <Menu placement="bottom-end" isLazy>
        <MenuButton
          as={IconButton}
          aria-label={`Actions for ${expense.description}`}
          icon={<Icon as={MoreHorizontal} boxSize={4} />}
          variant="ghost"
          size="sm"
          color="muted"
          borderRadius="10px"
        />
        <MenuList minW="160px">
          <MenuItem as={Link} to={`/expenses/edit/${expense.id}`} icon={<Icon as={Pencil} boxSize={4} />}>
            Edit
          </MenuItem>
          <MenuItem
            icon={<Icon as={Trash2} boxSize={4} />}
            color="red.600"
            onClick={() => onRequestDelete(expense)}
          >
            Delete
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
};

const ExpenseList = ({ expenses, onDelete, isLoading = false, grouped = false }: ExpenseListProps) => {
  const toast = useToast();
  const { formatCurrency } = useCurrency();
  const [pending, setPending] = useState<Expense | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const confirmDelete = async () => {
    if (!pending) return;
    setIsDeleting(true);
    try {
      await onDelete(pending.id);
      toast({ title: 'Expense deleted', status: 'success', duration: 3000, isClosable: true });
      setPending(null);
    } catch (error: any) {
      toast({
        title: 'Could not delete the expense',
        description: error.message || 'Check your connection and try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <Stack spacing={4}>
        {[0, 1, 2, 3].map((i) => (
          <Flex key={i} align="center" gap={4}>
            <Skeleton boxSize={10} borderRadius="12px" />
            <Box flex={1}>
              <Skeleton h="14px" w="45%" mb={2} />
              <Skeleton h="12px" w="25%" />
            </Box>
            <Skeleton h="14px" w="70px" />
          </Flex>
        ))}
      </Stack>
    );
  }

  if (expenses.length === 0) {
    return (
      <Flex direction="column" align="center" textAlign="center" py={10} px={4}>
        <Flex boxSize={14} borderRadius="18px" bg="brand.50" color="brand.500" align="center" justify="center" mb={4}>
          <Icon as={ReceiptText} boxSize={6} />
        </Flex>
        <Text fontWeight={600} fontSize="lg">
          No expenses here yet
        </Text>
        <Text color="muted" mt={1} maxW="320px">
          Log what you spend and it will show up here, grouped by day.
        </Text>
        <Button as={Link} to="/expenses/add" colorScheme="brand" mt={5} leftIcon={<Icon as={Plus} boxSize={4} />}>
          Add expense
        </Button>
      </Flex>
    );
  }

  return (
    <>
      {grouped ? (
        <Stack spacing={6}>
          {groupByDay(expenses).map((group) => (
            <Box key={group.date}>
              <Flex
                justify="space-between"
                align="baseline"
                pb={2}
                mb={1}
                borderBottom="1px solid"
                borderColor="line"
              >
                <Text fontWeight={700} fontSize="sm">
                  {dayLabel(group.date)}
                  {['Today', 'Yesterday'].includes(dayLabel(group.date)) && (
                    <Text as="span" color="muted" fontWeight={500} ml={2}>
                      {dayjs(group.date).format('D MMM')}
                    </Text>
                  )}
                </Text>
                <Text fontSize="sm" color="muted" className="num">
                  {formatCurrency(group.total)}
                </Text>
              </Flex>
              {group.items.map((expense) => (
                <ExpenseRow key={expense.id} expense={expense} showDate={false} onRequestDelete={setPending} />
              ))}
            </Box>
          ))}
        </Stack>
      ) : (
        <Box>
          {sortByDateDesc(expenses).map((expense) => (
            <ExpenseRow key={expense.id} expense={expense} showDate onRequestDelete={setPending} />
          ))}
        </Box>
      )}

      <AlertDialog isOpen={pending !== null} leastDestructiveRef={cancelRef} onClose={() => setPending(null)} isCentered>
        <AlertDialogOverlay bg="rgba(22, 27, 46, 0.45)">
          <AlertDialogContent borderRadius="20px" mx={4}>
            <AlertDialogHeader fontFamily="heading" fontSize="xl" pb={1}>
              Delete this expense?
            </AlertDialogHeader>
            <AlertDialogBody color="muted">
              {pending && (
                <>
                  “{pending.description}” for {formatCurrency(Number(pending.amount))} will be removed. This can’t be undone.
                </>
              )}
            </AlertDialogBody>
            <AlertDialogFooter gap={3}>
              <Button ref={cancelRef} variant="soft" onClick={() => setPending(null)}>
                Keep it
              </Button>
              <Button colorScheme="red" onClick={confirmDelete} isLoading={isDeleting}>
                Delete expense
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default ExpenseList;
