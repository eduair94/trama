import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SituationPage } from '@/components/situation';
import { pageMetadata } from '@/lib/metadata';
import { guidePath, readerOf, situationBySlug } from '@/lib/situations';
import { clip } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ para?: string }>;
}

const find = async ({ params, searchParams }: Props) => ({
  situation: situationBySlug((await params).slug),
  reader: readerOf((await searchParams).para),
});

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { situation, reader } = await find(props);
  if (!situation) return { title: 'No encontramos esa guía' };
  const { title, lead } = situation.sides[reader];
  return pageMetadata(guidePath(situation), { canonical: guidePath(situation, reader), title, description: clip(lead, 170) });
}

export default async function Page(props: Props) {
  const { situation, reader } = await find(props);
  if (!situation) notFound();
  return <SituationPage situation={situation} reader={reader} />;
}
