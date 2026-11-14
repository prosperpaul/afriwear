import type { Metadata } from 'next';
import ResetPassword from '@/components/account/ResetPassword';

export const metadata: Metadata = { title: 'Reset your password | AfriWear', robots: { index: false } };

export default function ResetPasswordPage() {
  return <ResetPassword />;
}
