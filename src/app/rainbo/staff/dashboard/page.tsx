'use client';

import { useEffect, useState } from 'react';
import RainboShell from '../RainboShell';
import RainboDashboard from '@/components/RainboDashboard';
import { currentRainboUser } from '@/lib/rainbo/store';
import type { RainboUser } from '@/lib/rainbo/types';

export default function RainboDashboardPage() {
  const [user, setUser] = useState<RainboUser | null>(null);
  useEffect(() => { setUser(currentRainboUser()); }, []);
  if (!user) return null;
  const isAdmin = user.role === 'admin';
  return (
    <RainboShell title={isAdmin ? 'KPI Dashboard' : 'Center Dashboard'} subtitle={isAdmin ? 'Rainbo Initiative activities and program performance' : `${user.fullName} · ${user.center}`}>
      <RainboDashboard lockedCenter={isAdmin ? undefined : user.center} />
    </RainboShell>
  );
}
