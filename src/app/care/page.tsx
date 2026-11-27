import { getContent } from '@/lib/data';
import { CareClient } from './CareClient';

export const dynamic = 'force-dynamic';

export default function CarePage() {
  const articles = getContent({ module: 'CARE_WELLNESS', status: 'published' });
  return <CareClient articles={articles} />;
}
