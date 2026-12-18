import { RotateCcw } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function ReviewPage() {
  return (
    <PlaceholderPage
      title="Review"
      subtitle="Spaced repetition for missed questions and concept flashcards."
      icon={RotateCcw}
      empty="Nothing due. Missed questions and flashcards you enroll will show up here."
      phase={5}
    />
  );
}
