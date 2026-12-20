import { useState } from 'react';
import {
  Alert,
  AlertIcon,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Link as ChakraLink,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';

interface LoginFormData {
  username: string;
  password: string;
}

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    await login(data.username, data.password);
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to see this month's spending.">
      {error && (
        <Alert status="error" mb={5} borderRadius="12px">
          <AlertIcon />
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={5}>
          <FormControl id="username" isInvalid={!!errors.username}>
            <FormLabel>Username</FormLabel>
            <Input
              size="lg"
              autoComplete="username"
              {...register('username', { required: 'Enter your username' })}
            />
            <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
          </FormControl>

          <FormControl id="password" isInvalid={!!errors.password}>
            <FormLabel>Password</FormLabel>
            <InputGroup size="lg">
              <Input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                {...register('password', {
                  required: 'Enter your password',
                  minLength: { value: 6, message: 'Passwords are at least 6 characters' },
                })}
              />
              <InputRightElement>
                <IconButton
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  icon={showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                  variant="ghost"
                  size="sm"
                  color="muted"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </InputRightElement>
            </InputGroup>
            <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
          </FormControl>

          <Button type="submit" colorScheme="brand" size="lg" mt={2} isLoading={isLoading} loadingText="Signing in">
            Sign in
          </Button>
          <Text textAlign="center" color="muted" fontSize="sm">
            New here?{' '}
            <ChakraLink as={RouterLink} to="/register" color="brand.600" fontWeight={600}>
              Create an account
            </ChakraLink>
          </Text>
        </Stack>
      </form>
    </AuthShell>
  );
};

export default Login;
