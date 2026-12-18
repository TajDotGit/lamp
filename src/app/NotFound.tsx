import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" subtitle="That page isn't on the shelves." />
      <Button asChild variant="secondary">
        <Link to="/">Back home</Link>
      </Button>
    </>
  );
}
