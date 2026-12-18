import { BookA } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function GlossaryPage() {
  return (
    <PlaceholderPage
      title="Glossary"
      subtitle="Key LSAT terms with definitions and cross-references."
      icon={BookA}
      empty="No terms yet. Glossary entries will appear here."
      phase={7}
    />
  );
}
