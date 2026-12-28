import { accountsOpen } from '@/lib/identity';
import { reviewOpen } from '@/lib/session';
import { isSomebodyIn } from '@/lib/visitor';
import { Field, input } from './forms';
import { Button, Inside, Section } from './ui';

/** The words of `?estado=` for a key that did not open the door. */
export const DOOR_ERRORS: Record<string, string> = {
  clave: 'esa clave no es correcta.',
  limite: 'hubo demasiados intentos. Probá en diez minutos.',
};

/** The two ways into a panel: an account that is on the list (`ADMINS`), or the key. `back`: the panel they asked for. */
export async function PanelDoor({ back, error }: { back: '/admin' | '/revision'; error?: string }) {
  if (!reviewOpen()) return <p>El panel está cerrado: falta configurar su clave.</p>;
  return (
    <div className="max-w-text space-y-8">
      {accountsOpen() && (
        <Section title="Con tu cuenta">
          {(await isSomebodyIn()) ? (
            <p>
              La cuenta con la que entraste no abre este panel. Para usar otra, cerrá la sesión en <Inside href="/cuenta">Tu cuenta</Inside>
              .
            </p>
          ) : (
            <p>
              <Inside href={`/api/cuenta/entrar?volver=${back}`} rel="nofollow" alone strong>
                Entrar con Google
              </Inside>
            </p>
          )}
        </Section>
      )}
      <Section title="Con la clave">
        <form action="/api/revision" method="post" className="space-y-4">
          <input type="hidden" name="accion" value="entrar" />
          <input type="hidden" name="panel" value={back} />
          <Field label="Clave" error={error}>
            {(ids) => <input {...ids} type="password" name="clave" required autoComplete="current-password" className={input} />}
          </Field>
          <Button>Entrar</Button>
        </form>
      </Section>
    </div>
  );
}
