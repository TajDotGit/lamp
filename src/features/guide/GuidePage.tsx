import { BookOpen } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function GuidePage() {
  return (
    <PlaceholderPage
      title="Study Guide"
      subtitle="Lessons on the LSAT, Logical Reasoning, Reading Comprehension and strategy."
      icon={BookOpen}
      empty="Lessons will appear here once content is added."
      phase={7}
    />
  );
}
