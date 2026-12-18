import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LampIcon } from '@/components/Wordmark';
import { isSupabaseConfigured } from '@/lib/supabase';
import { useAuth } from './auth';

export function LockScreen() {
  const { signIn, enterDevBypass } = useAuth();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!passcode) return;
    setBusy(true);
    setError(null);
    const result = await signIn(passcode);
    setBusy(false);
    if (result.error) {
      setError(result.error);
      setPasscode('');
    }
  }

  return (
    <div className="grain flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-card border border-border bg-surface p-8 shadow-2xl shadow-black/40">
        <div className="flex flex-col items-center text-center">
          <LampIcon className="h-14 w-14" />
          <h1 className="mt-3 text-4xl tracking-[0.2em]">LAMP</h1>
          <p className="small-caps mt-1 text-sm text-muted">LSAT Analysis &amp; Mastery Platform</p>
          <div className="brass-rule mx-auto" />
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-3">
          <label htmlFor="passcode" className="sr-only">
            Passcode
          </label>
          <Input
            id="passcode"
            type="password"
            autoComplete="current-password"
            placeholder="Enter passcode"
            autoFocus
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            disabled={!isSupabaseConfigured || busy}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'passcode-error' : undefined}
          />
          <Button type="submit" size="lg" className="w-full" disabled={!isSupabaseConfigured || busy || !passcode}>
            {busy && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
            Enter
          </Button>
          {error && (
            <p id="passcode-error" role="alert" className="text-center text-sm text-incorrect">
              {error}
            </p>
          )}
        </form>

        {!isSupabaseConfigured && (
          <div className="mt-6 rounded-btn border border-flag/40 bg-flag/10 p-3 text-sm text-muted">
            Supabase isn't configured. Copy <code>.env.example</code> to <code>.env.local</code> and fill it in.
            {import.meta.env.DEV && (
              <Button variant="secondary" size="sm" className="mt-3 w-full" onClick={enterDevBypass}>
                Continue without Supabase (dev only)
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
