import type { Metadata } from 'next';
import AccountPage from '@/components/account/AccountPage';

export const metadata: Metadata = { title: 'Your account | AfriWear', robots: { index: false } };

export default function Account() {
  return <AccountPage />;
}
