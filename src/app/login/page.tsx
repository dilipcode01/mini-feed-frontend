'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/api';
import { LoginForm } from '@/components/auth';
import { Header, Container } from '@/components/layout';
import { Loading } from '@/components/common';

export default function LoginPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push('/feed');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <>
        <Header />
        <Container>
          <Loading text="Checking authentication..." />
        </Container>
      </>
    );
  }

  if (isAuthenticated) {
    return (
      <>
        <Header />
        <Container>
          <Loading text="Redirecting to feed..." />
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />
      <Container>
        <main>
          <LoginForm />
        </main>
      </Container>
    </>
  );
}
