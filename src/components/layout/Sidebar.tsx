import { Avatar, Box, Button, Flex, Icon, Stack, Text } from '@chakra-ui/react';
import { LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandMark from './BrandMark';
import { NAV_ITEMS } from './navItems';

const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <Flex
      as="nav"
      aria-label="Main"
      direction="column"
      display={{ base: 'none', md: 'flex' }}
      w="248px"
      flexShrink={0}
      h="100vh"
      position="sticky"
      top={0}
      bg="white"
      borderRight="1px solid"
      borderColor="line"
      px={4}
      py={6}
    >
      <Box px={2} mb={10}>
        <BrandMark />
      </Box>

      <Stack spacing={1}>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end}>
            {({ isActive }) => (
              <Flex
                align="center"
                gap={3}
                px={3}
                py={2.5}
                borderRadius="12px"
                fontWeight={isActive ? 600 : 500}
                color={isActive ? 'brand.600' : 'muted'}
                bg={isActive ? 'brand.50' : 'transparent'}
                _hover={{ bg: isActive ? 'brand.50' : '#F5F6FA', color: isActive ? 'brand.600' : 'ink' }}
                transition="background 0.15s, color 0.15s"
              >
                <Icon as={item.icon} boxSize={5} strokeWidth={isActive ? 2.4 : 2} />
                <Text>{item.label}</Text>
              </Flex>
            )}
          </NavLink>
        ))}
      </Stack>

      <Box mt="auto" pt={6} borderTop="1px solid" borderColor="line">
        <Flex align="center" gap={3} px={2} mb={3}>
          <Avatar size="sm" name={user?.username} bg="brand.100" color="brand.700" />
          <Box minW={0}>
            <Text fontWeight={600} fontSize="sm" noOfLines={1}>
              {user?.username ?? 'Signed in'}
            </Text>
            {user?.email && (
              <Text fontSize="xs" color="muted" noOfLines={1}>
                {user.email}
              </Text>
            )}
          </Box>
        </Flex>
        <Button
          onClick={logout}
          variant="ghost"
          w="full"
          justifyContent="flex-start"
          leftIcon={<Icon as={LogOut} boxSize={4} />}
          color="muted"
          fontWeight={500}
          size="sm"
        >
          Sign out
        </Button>
      </Box>
    </Flex>
  );
};

export default Sidebar;
