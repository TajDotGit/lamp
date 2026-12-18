import { ChartColumn } from 'lucide-react';
import { PlaceholderPage } from '@/components/PlaceholderPage';

export default function AnalyticsPage() {
  return (
    <PlaceholderPage
      title="Analytics"
      subtitle="Accuracy, timing and confidence by question type."
      icon={ChartColumn}
      empty="Not enough data yet. Answer some questions and your charts will fill in."
      phase={6}
    />
  );
}
