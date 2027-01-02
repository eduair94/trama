import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { HelpBox, Report, WayList, Ways } from '@/components/blocks';
import { AboutMedicineLinks, asItIs, tellingMedicines } from '@/components/medicine';
import { ActionsOf } from '@/components/practice';
import { GapLinks, WorkList } from '@/components/research';
import { Box, Columns, Heading, Inside, JsonLd, Outside, Section, Small } from '@/components/ui';
import { Contributions, Findings, Reach, Signers, Terms, WorkChart } from '@/components/work';
import { AGES, FORMATS, GROUPS, THEMES } from '@/content/research-vocabulary';
import { NO_ACTION } from '@/content/practice';
import { GAPS } from '@/content/research-gaps';
import { pageMetadata } from '@/lib/metadata';
import { actionPath, actionsOf, nearTo, PRACTICE } from '@/lib/practice';
import {
  isDelicateTheme,
  placesOf,
  reasonOf,
  relatedTo,
  signedBy,
  tellsResults,
  themeAddress,
  workBySlug,
  workPath,
  type Work,
} from '@/lib/research';
import { workData } from '@/lib/structured';
import { synthesesWith, synthesisPath } from '@/lib/syntheses';
import { termsOf } from '@/lib/terms';
import { clip } from '@/lib/text';

type Props = { params: Promise<{ slug: string }> };

const recordOf = ({ format, year, where }: Work) => `${FORMATS[format]}, ${year}.${where && ` ${where}.`}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = workBySlug((await params).slug);
  if (!work) return { title: 'No encontramos ese trabajo' };
  return pageMetadata(workPath(work), {
    title: work.title,
    description: clip(work.digest?.answer ?? (work.about || `${recordOf(work)} ${signedBy(work, 3)}`), 165),
    index: tellsResults(work),
  });
}

const TREATS = ['medicacion', 'otros-tratamientos', 'psicoterapia'];

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = workBySlug(slug);
  if (!work) notFound();
  const path = workPath(work);
  // Its title was corrected, or its record joined another one.
  if (!path.endsWith(`/${slug}`)) permanentRedirect(path);
  const { digest } = work;
  const [first, ...rest] = placesOf(work);
  const related = relatedTo(work);
  const together = synthesesWith(work);
  const actions = actionsOf(work);
  const reason = reasonOf(work);
  const near = reason ? nearTo(work) : [];
  const terms = digest ? termsOf(digest) : [];
  const { tell, some } = work.themes.some(isDelicateTheme)
    ? { tell: asItIs, some: false }
    : tellingMedicines(digest ? [...digest.found.map(({ text }) => text), digest.sums?.conclusion ?? '', digest.did] : []);
  const gaps = GAPS.filter((gap) => gap.works.includes(work.id));
  const who = [...work.ages.map((key) => AGES[key]), ...work.groups.map((key) => GROUPS[key]), ...work.departments];
  return (
    <>
      <JsonLd data={workData(work)} />
      <Heading
        title={work.title}
        lang={work.lang}
        trail={{ section: '/investigacion/trabajos', label: 'Tesis y artículos', path }}
        tone="black"
      >
        {(digest || work.about) && <p>{digest?.answer ?? work.about}</p>}
        <Small>
          {recordOf(work)} <Signers work={work} most={12} />
        </Small>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Outside href={first!.href} className="outside action action-cream text-body">
            {first!.label}
          </Outside>
          {rest.map(({ href, label }) => (
            <Outside key={href} href={href} alone>
              {label}
            </Outside>
          ))}
        </p>
      </Heading>
      <Columns
        first={work.themes.some(isDelicateTheme) ? <HelpBox /> : undefined}
        aside={
          <>
            {work.themes.some((theme) => TREATS.includes(theme)) && (
              <Box title="Un estudio no es una receta" tone="wash">
                <p>
                  Cuenta qué pasó con quienes participaron. Si tomás una medicación, no la dejes ni la cambies por tu cuenta: consultá con
                  quien te atiende.
                </p>
              </Box>
            )}
            <Ways title="Sus temas" ways={work.themes.map((theme) => [themeAddress(theme), THEMES[theme].label])} />
            <Box title="Cómo se escribió esta página" tone="wash">
              {digest ? (
                <>
                  <p>
                    La escribió una inteligencia artificial a partir{' '}
                    {digest.isWhole
                      ? 'del documento del trabajo. Si es muy largo, leyó su comienzo y su final'
                      : 'del resumen que publicaron los autores. No leyó el trabajo entero'}
                    . Un programa comprobó que cada cifra y cada cita estén en ese texto. Una segunda lectura sacó las frases que no se
                    sostenían.
                  </p>
                  <p>
                    <strong>Ningún profesional la revisó.</strong> Antes de usar un dato, leelo en el original.
                  </p>
                </>
              ) : (
                <p>
                  No encontramos un resumen ni un documento abierto que alcancen para contar qué encontró este trabajo, o lo que salió no
                  pasó nuestros controles. Preferimos mostrar sólo su ficha.
                </p>
              )}
              <p>
                Si algo está mal, o es tu trabajo y querés cambiar o sacar esta página, <Report about={path}>avisanos</Report>.
              </p>
            </Box>
          </>
        }
      >
        {digest && (
          <>
            {digest.found.length > 0 ? (
              <Section title="Qué encontró">
                <Findings found={digest.found} tell={tell} />
                {digest.sums?.chart && <WorkChart chart={digest.sums.chart} work={work} />}
              </Section>
            ) : (
              <Section title="Qué encontró">
                <p className="max-w-text">
                  {digest.isWhole
                    ? 'El documento no cuenta resultados que podamos citar.'
                    : 'El resumen publicado no cuenta sus resultados. Están en el trabajo original.'}
                </p>
              </Section>
            )}
            {digest.sums?.conclusion && (
              <Section title="Qué se puede concluir">
                <p className="max-w-text">{tell(digest.sums.conclusion)}</p>
              </Section>
            )}
            <Section title="Qué aporta a la salud mental">
              <Contributions adds={digest.adds} />
            </Section>
            <Section title="Qué hicieron">
              <p className="max-w-text">{tell(digest.did)}</p>
              {some && <AboutMedicineLinks />}
              {who.length > 0 && <Small muted>A quiénes o qué lugares mira: {who.join(', ')}.</Small>}
              {work.shared && <Small muted>Estudió varios países, y Uruguay es uno de ellos.</Small>}
            </Section>
          </>
        )}
        {(work.methods.length > 0 || digest) && (
          <Section title="Hasta dónde llega">
            <Reach work={work} />
          </Section>
        )}
        {(actions.length > 0 || reason) && (
          <Section title="Qué se puede hacer con esto">
            {actions.length > 0 ? (
              <>
                <p className="max-w-text">Junto con otros trabajos, lleva a estas acciones:</p>
                <ActionsOf actions={actions} work={work} />
              </>
            ) : (
              <>
                <p className="max-w-text">
                  {NO_ACTION[reason!].means} Por eso no lo sumamos a <Inside href={PRACTICE}>las acciones que salen del catálogo</Inside>.
                </p>
                {near.length > 0 && (
                  <>
                    <p className="max-w-text">Estas acciones salen de otros trabajos sobre los mismos temas:</p>
                    <WayList ways={near.map((action) => [actionPath(action), action.title])} />
                  </>
                )}
              </>
            )}
          </Section>
        )}
        {terms.length > 0 && (
          <Section title="Qué quieren decir estas palabras">
            <Terms terms={terms} />
          </Section>
        )}
        {together.length > 0 && (
          <Section title="Qué dice junto a otros trabajos">
            <WayList ways={together.map((synthesis) => [synthesisPath(synthesis), synthesis.title])} />
          </Section>
        )}
        {gaps.length > 0 && (
          <Section title="Qué falta saber">
            <p className="max-w-text">Este trabajo está entre los más cercanos a una pregunta que sigue sin respuesta en Uruguay:</p>
            <GapLinks gaps={gaps} />
          </Section>
        )}
        {related.length > 0 && (
          <Section title="Trabajos parecidos">
            <WorkList works={related} />
          </Section>
        )}
      </Columns>
    </>
  );
}
