import { useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useToast,
} from '@chakra-ui/react';
import { CheckIcon, ChevronDownIcon } from '@chakra-ui/icons';
import { CURRENCIES, CurrencyCode, getCurrencyOption, useCurrency } from '../../context/CurrencyContext';

const CurrencyMenu = () => {
  const { currency, option: selected, setCurrency } = useCurrency();
  const [pending, setPending] = useState<CurrencyCode | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const toast = useToast();

  const next = pending ? getCurrencyOption(pending) : null;

  const confirm = async () => {
    if (!pending) return;
    setIsSaving(true);
    try {
      await setCurrency(pending);
      setPending(null);
    } catch {
      toast({
        title: 'Could not save the currency',
        description: 'Check your connection and try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Menu placement="bottom-end">
        <MenuButton
          as={Button}
          variant="soft"
          rightIcon={<ChevronDownIcon />}
          aria-label={`Currency: ${selected.name}`}
        >
          {selected.symbol} {currency}
        </MenuButton>
        <MenuList zIndex={20} minW="220px">
          {CURRENCIES.map((option) => (
            <MenuItem
              key={option.code}
              onClick={() => option.code !== currency && setPending(option.code)}
              icon={option.code === currency ? <CheckIcon color="brand.500" /> : <span style={{ width: 12, display: 'inline-block' }} />}
            >
              <Text as="span" fontWeight={600} mr={2}>
                {option.code}
              </Text>
              <Text as="span" color="muted">
                {option.name}
              </Text>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>

      <AlertDialog isOpen={!!pending} leastDestructiveRef={cancelRef} onClose={() => setPending(null)} isCentered>
        <AlertDialogOverlay>
          <AlertDialogContent borderRadius="16px" mx={4}>
            <AlertDialogHeader fontSize="lg" fontWeight={700}>
              Switch to {next?.name}?
            </AlertDialogHeader>
            <AlertDialogBody color="muted">
              Your saved amounts and budget stay the same numbers and only the symbol changes. They aren't
              converted, so {selected.symbol}500 will show as {next?.symbol}500. The choice is saved to your account.
            </AlertDialogBody>
            <AlertDialogFooter gap={3}>
              <Button ref={cancelRef} variant="ghost" onClick={() => setPending(null)}>
                Cancel
              </Button>
              <Button colorScheme="brand" onClick={confirm} isLoading={isSaving}>
                Switch to {pending}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default CurrencyMenu;
