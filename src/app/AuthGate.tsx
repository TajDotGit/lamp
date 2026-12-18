import type { ReactNode } from 'react';
import { LampIcon } from '@/components/Wordmark';
import { useAuth } from './auth';
import { LockScreen } from './LockScreen';

export function AuthGate({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  if (status === 'loading') {
    return (
      <div className="flex min-h-dvh items-center justify-center" aria-busy="true" aria-label="Loading">
        <LampIcon className="h-12 w-12 animate-pulse" />
      </div>
    );
  }
  if (status === 'signed-out') return <LockScreen />;
  return <>{children}</>;
}
