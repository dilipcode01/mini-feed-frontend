'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/common';
import { useAuth } from '@/hooks/api';
import { validateEmail } from '@/lib/utils';
import {
  FormContainer,
  Form,
  FormTitle,
  FormSubtitle,
  FormActions,
  ErrorMessage,
  UserGrid,
  UserCard,
  UserName,
  UserEmail,
  QuickLoginSection,
  QuickLoginTitle,
} from './LoginForm.styles';

const MOCK_USERS = [
  { email: 'john@example.com', name: 'John Doe' },
  { email: 'jane@example.com', name: 'Jane Smith' },
  { email: 'mike@example.com', name: 'Mike Johnson' },
  { email: 'sarah@example.com', name: 'Sarah Wilson' },
  { email: 'david@example.com', name: 'David Brown' },
  { email: 'emma@example.com', name: 'Emma Davis' },
  { email: 'alex@example.com', name: 'Alex Miller' },
  { email: 'lisa@example.com', name: 'Lisa Garcia' },
  { email: 'tom@example.com', name: 'Tom Anderson' },
  { email: 'amy@example.com', name: 'Amy Taylor' },
];

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ email?: string }>({});
  const { login, loading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { email?: string } = {};
    
    const emailValidation = validateEmail(email);
    if (emailValidation) {
      newErrors.email = emailValidation;
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      await login({ email });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleUserClick = (userEmail: string) => {
    setEmail(userEmail);
    setErrors({});
  };

  return (
    <FormContainer>
      <Form onSubmit={handleSubmit}>
        <FormTitle>Welcome to Mini Feed</FormTitle>
        <FormSubtitle>Sign in to start sharing your thoughts</FormSubtitle>
        
        <Input
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          error={errors.email}
          required
          fullWidth
        />
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        
        <FormActions>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={!email.trim()}
            fullWidth
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </FormActions>
      </Form>

      <QuickLoginSection>
        <QuickLoginTitle>Quick Login - Click any user:</QuickLoginTitle>
        <UserGrid>
          {MOCK_USERS.map(user => (
            <UserCard 
              key={user.email} 
              onClick={() => handleUserClick(user.email)}
              $active={email === user.email}
            >
              <UserName $active={email === user.email}>{user.name}</UserName>
              <UserEmail $active={email === user.email}>{user.email}</UserEmail>
            </UserCard>
          ))}
        </UserGrid>
      </QuickLoginSection>
    </FormContainer>
  );
}
