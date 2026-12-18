import { LogOut } from 'lucide-react';
import { useAuth } from '@/app/auth';
import { Button } from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';

export default function SettingsPage() {
  const { signOut, devBypass } = useAuth();
  return (
    <>
      <PageHeader title="Settings" subtitle="Test date, timing, SRS, reading preferences and data." />
      <div className="space-y-4">
        <Card>
          <CardTitle>Preferences</CardTitle>
          <p className="mt-2 text-sm text-muted">Test date, timing, SRS and reading options arrive in build phase 9.</p>
        </Card>
        <Card>
          <CardTitle>Account</CardTitle>
          <p className="mt-2 text-sm text-muted">
            {devBypass ? 'Running in local dev mode without Supabase.' : 'Signed in with your passcode.'}
          </p>
          <Button variant="secondary" className="mt-4" onClick={() => void signOut()}>
            <LogOut aria-hidden className="h-4 w-4" /> Sign out
          </Button>
        </Card>
      </div>
    </>
  );
}
