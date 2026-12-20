import { Button, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { CheckIcon, ChevronDownIcon } from '@chakra-ui/icons';
import { CURRENCIES, useCurrency } from '../../context/CurrencyContext';

const CurrencyMenu = () => {
  const { currency, setCurrency } = useCurrency();
  const selected = CURRENCIES.find((option) => option.code === currency);

  return (
    <Menu placement="bottom-end">
      <MenuButton
        as={Button}
        variant="soft"
        rightIcon={<ChevronDownIcon />}
        aria-label={`Currency: ${selected?.name}`}
      >
        {selected?.symbol} {currency}
      </MenuButton>
      <MenuList zIndex={20} minW="220px">
        {CURRENCIES.map((option) => (
          <MenuItem
            key={option.code}
            onClick={() => setCurrency(option.code)}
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
  );
};

export default CurrencyMenu;
