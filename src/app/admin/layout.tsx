import type { Metadata } from 'next';
import AdminShell from '@/components/AdminShell';

export const metadata: Metadata = {
  title: {
    default: 'iHEAL Admin — Dashboard',
    template: '%s · iHEAL Admin',
  },
  description: 'iHEAL Administration Panel',
  applicationName: 'iHEAL Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}