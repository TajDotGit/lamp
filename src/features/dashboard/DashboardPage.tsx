import { Link } from 'react-router-dom';
import { CalendarClock, Clock, Flame, Play, Sparkles, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { daysUntil, DEFAULT_TEST_WINDOW } from '@/lib/dates';

export default function DashboardPage() {
  const days = daysUntil(DEFAULT_TEST_WINDOW);
  return (
    <>
      <PageHeader title="Good to see you, Taj" subtitle="Pick up where you left off, or start something new." />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardTitle className="flex items-center gap-2">
            <CalendarClock aria-hidden className="h-4 w-4" /> Countdown
          </CardTitle>
          <p className="mt-3 font-display text-5xl font-semibold text-brass tabular">{days}</p>
          <p className="text-sm text-muted">days to the June 2027 LSAT window</p>
          <p className="mt-2 text-xs text-muted/70">Set your exact test date in Settings.</p>
        </Card>

        <Card>
          <CardTitle className="flex items-center gap-2">
            <Clock aria-hidden className="h-4 w-4" /> Due today
          </CardTitle>
          <p className="mt-3 text-sm text-muted">No reviews due. Missed questions and flashcards will queue here.</p>
          <Button asChild variant="secondary" size="sm" className="mt-4">
            <Link to="/review">Open review</Link>
          </Button>
        </Card>

        <Card>
          <CardTitle className="flex items-center gap-2">
            <Play aria-hidden className="h-4 w-4" /> Quick start
          </CardTitle>
          <div className="mt-3 flex flex-col gap-2">
            <Button asChild size="sm">
              <Link to="/drills">
                <Target aria-hidden className="h-4 w-4" /> Build a drill
              </Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link to="/tests">Practice tests</Link>
            </Button>
          </div>
        </Card>

        <Card className="md:col-span-2">
          <CardTitle className="flex items-center gap-2">
            <Sparkles aria-hidden className="h-4 w-4" /> Recent results
          </CardTitle>
          <p className="mt-3 text-sm text-muted">No sessions yet. Your last five results will show here.</p>
        </Card>

        <Card>
          <CardTitle className="flex items-center gap-2">
            <Flame aria-hidden className="h-4 w-4" /> Weak spots
          </CardTitle>
          <p className="mt-3 text-sm text-muted">Needs at least 5 attempts per question type.</p>
        </Card>
      </div>
    </>
  );
}
