import { concernMetadata, ConcernPage } from '@/components/concern';

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async ({ params }: Props) => concernMetadata('trastornos', (await params).slug);

export default async function Page({ params }: Props) {
  return <ConcernPage section="trastornos" slug={(await params).slug} />;
}
