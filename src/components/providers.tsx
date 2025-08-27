'use client';

import { AuthProvider } from '@/contexts/auth-context';
import { BookingProvider } from '@/contexts/booking-context';
import { type ReactNode } from 'react';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <BookingProvider>{children}</BookingProvider>
    </AuthProvider>
  );
}
