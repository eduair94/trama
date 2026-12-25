import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, Part, Report } from '@/components/blocks';
import { Phones } from '@/components/service';
import { Box, Columns, Day, Dialable, Heading, Inside, JsonLd, Mail, Outside, Section, Small, Sources } from '@/components/ui';
import { addressOf, AREAS, benefitBySlug, whereOf } from '@/lib/benefits';
import { pageMetadata } from '@/lib/metadata';
import { trailData } from '@/lib/structured';
import { clip } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const benefit = benefitBySlug((await params).slug);
  return benefit
    ? pageMetadata(`/beneficios/${benefit.slug}`, {
        title: benefit.name,
        description: clip(`${benefit.summary} Requisitos, papeles y pasos.`, 170),
      })
    : { title: 'No encontramos ese beneficio' };
}

export default async function BenefitPage({ params }: Props) {
  const benefit = benefitBySlug((await params).slug);
  if (!benefit) notFound();
  const path = `/beneficios/${benefit.slug}`;
  const { phones, mail, link, cost, time, ifDenied, caveat } = benefit;
  return (
    <>
      <JsonLd data={trailData('/beneficios', 'Beneficios', path, benefit.name)} />
      <Heading title={benefit.name}>
        <p>{benefit.summary}</p>
        <Small className="mt-2">
          {AREAS[benefit.area]}. {whereOf(benefit)}.
        </Small>
        <Small>
          <Inside href="/beneficios" alone>
            Todos los beneficios
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Si necesitás un informe médico">
              <p>
                <Inside href="/beneficios/con-tu-psiquiatra">Qué pedirle a tu psiquiatra</Inside>, y qué hacer si todavía no tenés uno.
              </p>
              <p>
                <Inside href="/beneficios/con-tu-psiquiatra#negaron">Si te lo niegan</Inside>
              </p>
            </Box>
            <HelpBox />
            <Box title="Qué es esta ficha" tone="wash">
              <p>
                Resume páginas oficiales leídas el <Day day={benefit.checkedOn} long />. Los montos y requisitos cambian: confirmalos antes
                de ir. Quien decide es el organismo.
              </p>
              <p>
                <Report about={path} alone>
                  Avisar que algo cambió
                </Report>
              </p>
            </Box>
          </>
        }
      >
        <Box title="Con un problema de salud mental" className="mb-9">
          <p>{benefit.mental}</p>
          {caveat && <p>{caveat}</p>}
        </Box>
        <Part id="da" title="Qué te da" items={benefit.gives} />
        <Part id="quien" title="Quién lo puede pedir" items={benefit.who} />
        <Part id="papeles" title="Qué llevar" items={benefit.papers} />
        <Part id="pasos" title="Cómo se pide" items={benefit.steps} ordered />
        {(phones.length > 0 || mail || link) && (
          <Section id="contacto" title="Dónde">
            {phones.length > 0 && <Phones phones={phones} />}
            {mail && (
              <p>
                <Mail address={mail} />
              </p>
            )}
            {link && (
              <p>
                <Outside href={link}>Ir a la página oficial</Outside>
              </p>
            )}
          </Section>
        )}
        <Part id="plazos" title="Cuánto tarda y cuánto dura" items={time ? [time] : []} />
        <Part id="costo" title="Cuánto cuesta" items={cost ? [cost] : []} />
        {ifDenied && (
          <Section id="negado" title="Si te lo niegan">
            <p>
              <Dialable>{ifDenied}</Dialable>
            </p>
          </Section>
        )}
        <Part id="falta" title="Qué no dice la página oficial" items={benefit.unknowns} />
        <Section id="fuentes" title="De dónde sale">
          <Sources sources={benefit.sources} />
          <p className="mt-6">
            <Inside href={addressOf({ tema: benefit.area })} alone strong>
              Más sobre «{AREAS[benefit.area]}»
            </Inside>
          </p>
        </Section>
      </Columns>
    </>
  );
}
