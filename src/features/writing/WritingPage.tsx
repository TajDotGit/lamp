import { PenLine } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function WritingPage() {
  return (
    <PlaceholderPage
      title="Argumentative Writing"
      subtitle="Timed prewriting and essay practice with self-assessment."
      icon={PenLine}
      empty="No essays yet. Pick a prompt to start a timed session."
      phase={8}
    />
  );
}
