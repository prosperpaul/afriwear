import { Suspense } from 'react';
import type { Metadata } from 'next';
import AuthPage from '@/components/account/AuthPage';

export const metadata: Metadata = {
  title: 'Sign in or create an account | AfriWear',
  robots: { index: false },
};

export default function SignIn() {
  return (
    // AuthPage reads ?mode=signup from the URL, which needs a Suspense boundary.
    <Suspense>
      <AuthPage />
    </Suspense>
  );
}
