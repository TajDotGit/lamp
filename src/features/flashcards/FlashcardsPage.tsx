import { Layers } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function FlashcardsPage() {
  return (
    <PlaceholderPage
      title="Flashcards"
      subtitle="Concept decks, scheduled with spaced repetition."
      icon={Layers}
      empty="No decks yet. Concept decks from the content library will appear here."
      phase={5}
    />
  );
}
