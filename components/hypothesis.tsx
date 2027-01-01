import type { ReactNode } from 'react';
import type { Conclusion } from '@/content/conclusions';
import { Box, Bullets, Section, Sources } from './ui';

type Parts = Pick<Conclusion, 'id' | 'title' | 'finding' | 'sources' | 'known' | 'limits'> & {
  study: Pick<Conclusion['study'], 'question' | 'design' | 'data' | 'size'>;
  /** The rows or the chart behind it. */
  evidence?: ReactNode;
  children?: ReactNode;
};
/** A conclusion of ours: what shows up, what was already published, why it may be wrong and the study that would settle it. */
export const Hypothesis = ({ id, title, finding, sources, known, limits, study, evidence, children }: Parts) => (
  <Section id={id} title={title} className="border-t-3 border-line pt-5">
    <div className="stack max-w-text">
      {finding.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
    {evidence}
    {sources.length > 0 && <Sources sources={sources} />}
    <div className="mt-5 max-w-text space-y-4">
      <div className="stack">
        <h3 className="font-bold">Qué estaba publicado</h3>
        <p>{known.text}</p>
        <Sources sources={known.sources} />
      </div>
      <div className="stack">
        <h3 className="font-bold">Por qué puede estar mal</h3>
        <Bullets items={limits} />
      </div>
      <Box title="Una tesis posible" tone="wash" level={3}>
        <p>
          <strong>{study.question}</strong>
        </p>
        <p>{study.design}</p>
        <p>
          <strong>Quién tiene los datos:</strong> {study.data}
        </p>
        <p>
          <strong>Tamaño:</strong> {study.size}.
        </p>
      </Box>
      {children}
    </div>
  </Section>
);
