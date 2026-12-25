import { concernMetadata, ConcernPage } from '@/components/concern';

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async ({ params }: Props) => concernMetadata('adicciones', (await params).slug);

export default async function Page({ params }: Props) {
  return <ConcernPage section="adicciones" slug={(await params).slug} />;
}
