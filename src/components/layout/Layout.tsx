import { Outlet } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = () => (
  <Flex minH="100vh" bg="canvas">
    <Sidebar />
    <Flex direction="column" flex="1" minW={0}>
      <Navbar />
      <Box
        as="main"
        flex="1"
        px={{ base: 4, md: 8, xl: 12 }}
        pt={{ base: 5, md: 10 }}
        pb={{ base: 28, md: 12 }}
      >
        <Box maxW="1180px" mx="auto">
          <Outlet />
        </Box>
      </Box>
    </Flex>
  </Flex>
);

export default Layout;
