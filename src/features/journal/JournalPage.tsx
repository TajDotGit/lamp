import { NotebookPen } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function JournalPage() {
  return (
    <PlaceholderPage
      title="Mistake Journal"
      subtitle="Why you missed it, and what you'll do next time."
      icon={NotebookPen}
      empty="No mistakes logged yet. Missed questions will appear here."
      phase={5}
    />
  );
}
