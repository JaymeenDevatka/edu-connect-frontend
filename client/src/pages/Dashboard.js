import { Box, Heading, Text, Button } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box p={8}>
      <Heading mb={4}>Welcome to your Dashboard</Heading>
      <Text mb={4}>Logged in as: {user?.email}</Text>
      <Text mb={4}>Role: {user?.role}</Text>
      <Button colorScheme="red" onClick={handleLogout}>
        Logout
      </Button>
    </Box>
  );
}