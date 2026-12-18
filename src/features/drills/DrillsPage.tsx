import { Target } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function DrillsPage() {
  return (
    <PlaceholderPage
      title="Drills"
      subtitle="Custom sets filtered by question type, difficulty and history."
      icon={Target}
      empty="No drills yet. Build one by question type, difficulty and pool."
      phase={4}
    />
  );
}
