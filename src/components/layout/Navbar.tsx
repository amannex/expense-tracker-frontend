import {
  Avatar,
  Box,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Text,
} from '@chakra-ui/react';
import { LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandMark from './BrandMark';
import { NAV_ITEMS } from './navItems';

/** Mobile chrome: a slim top bar and a bottom tab bar. Hidden from md up. */
const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <Flex
        display={{ base: 'flex', md: 'none' }}
        position="sticky"
        top={0}
        zIndex={10}
        h="60px"
        px={4}
        align="center"
        justify="space-between"
        bg="rgba(243, 244, 248, 0.85)"
        backdropFilter="saturate(180%) blur(12px)"
        borderBottom="1px solid"
        borderColor="line"
      >
        <BrandMark />
        <Menu placement="bottom-end">
          <MenuButton aria-label="Account" borderRadius="full" _focusVisible={{ boxShadow: 'outline' }}>
            <Avatar size="sm" name={user?.username} bg="brand.100" color="brand.700" />
          </MenuButton>
          <MenuList>
            <Box px={3} py={2}>
              <Text fontWeight={600} fontSize="sm">
                {user?.username}
              </Text>
              <Text fontSize="xs" color="muted">
                {user?.email}
              </Text>
            </Box>
            <MenuDivider />
            <MenuItem icon={<Icon as={LogOut} boxSize={4} />} onClick={logout}>
              Sign out
            </MenuItem>
          </MenuList>
        </Menu>
      </Flex>

      <Flex
        as="nav"
        aria-label="Main"
        display={{ base: 'flex', md: 'none' }}
        position="fixed"
        bottom={3}
        left={3}
        right={3}
        zIndex={10}
        bg="white"
        border="1px solid"
        borderColor="line"
        borderRadius="20px"
        boxShadow="0 12px 32px -12px rgba(22, 27, 46, 0.25)"
        px={2}
        py={2}
        justify="space-around"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} style={{ flex: 1 }}>
            {({ isActive }) => (
              <Flex
                direction="column"
                align="center"
                gap={0.5}
                py={1.5}
                borderRadius="14px"
                color={isActive ? 'brand.600' : 'muted'}
                bg={isActive ? 'brand.50' : 'transparent'}
              >
                <Icon as={item.icon} boxSize={5} strokeWidth={isActive ? 2.4 : 2} />
                <Text fontSize="11px" fontWeight={600}>
                  {item.label}
                </Text>
              </Flex>
            )}
          </NavLink>
        ))}
      </Flex>
    </>
  );
};

export default Navbar;
