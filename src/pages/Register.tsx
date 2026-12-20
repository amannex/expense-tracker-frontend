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
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register: registerUser, isLoading, error } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const password = watch('password');

  const onSubmit = async (data: RegisterFormData) => {
    await registerUser(data.username, data.email, data.password);
  };

  return (
    <AuthShell title="Create your account" subtitle="It takes a minute. Then add your first expense.">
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
              autoComplete="username"
              {...register('username', {
                required: 'Choose a username',
                minLength: { value: 3, message: 'Use at least 3 characters' },
              })}
            />
            <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
          </FormControl>

          <FormControl id="email" isInvalid={!!errors.email}>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              autoComplete="email"
              {...register('email', {
                required: 'Enter your email',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Enter an email like name@example.com',
                },
              })}
            />
            <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
          </FormControl>

          <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
            <FormControl id="password" isInvalid={!!errors.password}>
              <FormLabel>Password</FormLabel>
              <InputGroup>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...register('password', {
                    required: 'Choose a password',
                    minLength: { value: 6, message: 'Use at least 6 characters' },
                  })}
                />
                <InputRightElement>
                  <IconButton
                    aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                    icon={showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                    variant="ghost"
                    size="xs"
                    color="muted"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </InputRightElement>
              </InputGroup>
              <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
            </FormControl>

            <FormControl id="confirmPassword" isInvalid={!!errors.confirmPassword}>
              <FormLabel>Confirm password</FormLabel>
              <Input
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                {...register('confirmPassword', {
                  required: 'Type the password again',
                  validate: (value) => value === password || 'The passwords don’t match',
                })}
              />
              <FormErrorMessage>{errors.confirmPassword?.message}</FormErrorMessage>
            </FormControl>
          </SimpleGrid>

          <Button type="submit" colorScheme="brand" size="lg" mt={2} isLoading={isLoading} loadingText="Creating account">
            Create account
          </Button>
          <Text textAlign="center" color="muted" fontSize="sm">
            Already have an account?{' '}
            <ChakraLink as={RouterLink} to="/login" color="brand.600" fontWeight={600}>
              Sign in
            </ChakraLink>
          </Text>
        </Stack>
      </form>
    </AuthShell>
  );
};

export default Register;
