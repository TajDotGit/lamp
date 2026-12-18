import { FileText } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function TestsPage() {
  return (
    <PlaceholderPage
      title="Practice Tests"
      subtitle="Full tests and single sections in a LawHub-style interface."
      icon={FileText}
      empty="No practice tests yet. Tests from the content library will appear here."
      phase={3}
    />
  );
}
