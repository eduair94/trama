import type { ReactNode } from 'react';
import { boughtOf, boughtUrl, medlineOf, medlineUrl, namingMedicines, type Page, type Piece } from '@/lib/medicine-pages';
import { decimal } from '@/lib/text';
import type { Cell } from './table';
import { Dialable, Outside, Small } from './ui';

/** The name of a medicine, which leads to its page in MedlinePlus when it has one. */
export const MedicineLink = ({
  slug,
  page = medlineOf(slug),
  children,
  alone,
}: {
  slug: string;
  /** Another page than its own, as the one of its injection. */
  page?: Page;
  children: ReactNode;
  alone?: boolean;
}) => {
  return page ? (
    <Outside href={medlineUrl(page)} title={`${page.title}, en MedlinePlus (Estados Unidos)`} aside alone={alone}>
      {children}
    </Outside>
  ) : (
    children
  );
};
const Pieces = ({ of }: { of: Piece[] }) =>
  of.map((piece, index) =>
    typeof piece === 'string' ? (
      <Dialable key={index}>{piece}</Dialable>
    ) : (
      <MedicineLink key={index} slug={piece.slug}>
        {piece.words}
      </MedicineLink>
    ),
  );

/** Shows a text. Without more, as it is. */
export type Tell = (text: string) => ReactNode;
export const asItIs: Tell = (text) => text;
/**
 * How to show the texts of a page so that each medicine leads, the first time it is named, to where to read about it:
 * give it all of them, in the order they are read. Never on a page for a crisis: those tell what to do, and a page about a
 * medicine also tells of taking too much.
 */
export function tellingMedicines(texts: string[]): { tell: Tell; some: boolean } {
  const once = [...new Set(texts)];
  const pieces = namingMedicines(once);
  const shown = new Map(once.map((text, index) => [text, pieces[index]!]));
  return {
    tell: (text) => <Pieces of={shown.get(text) ?? [text]} />,
    some: pieces.flat().some((piece) => typeof piece === 'object'),
  };
}
/** One text on its own. */
export const Told = ({ children }: { children: string }) => <Pieces of={namingMedicines([children])[0]!} />;

/** What the State usually pays for a medicine, which leads to its purchases in Con la tuya. */
export function priceCell(slug: string): Cell {
  const bought = boughtOf(slug);
  if (!bought) return { show: <span className="whitespace-nowrap">Sin compras</span>, value: null };
  const { price } = bought;
  return {
    show: (
      <>
        <Outside href={boughtUrl(bought)} title={`Compras de ${bought.name.toLowerCase()}, en Con la tuya`} aside>
          {price ? `$ ${decimal(price.middle, 2)}` : 'Ver compras'}
        </Outside>
        {price && <span className="inline-block text-small whitespace-nowrap text-muted">&nbsp;por {price.unit}</span>}
      </>
    ),
    value: price?.middle ?? null,
  };
}

/** Says once in a page where the names of its medicines lead. */
export const AboutMedicineLinks = () => (
  <Small muted>
    El nombre de un medicamento lleva a su página en MedlinePlus, de la Biblioteca Nacional de Medicina de Estados Unidos. Las marcas, las
    dosis y los usos aprobados pueden ser otros en Uruguay. No cambies ni dejes una medicación sin hablar con quien te la indicó.
  </Small>
);
