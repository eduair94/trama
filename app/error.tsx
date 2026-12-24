'use client';

/** Plain on purpose: it shows when something the other components need may be what failed. The help line stays. */
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-page space-y-4 px-5 py-10">
      <h1 className="text-h1">Algo falló de nuestro lado</h1>
      <p>No es un problema de tu conexión. Probá de nuevo en un momento.</p>
      <p>
        <button
          type="button"
          onClick={reset}
          className="min-h-11 cursor-pointer border-2 border-line bg-blue px-4 py-2 font-sans font-bold text-cream hover:underline"
        >
          Probar de nuevo
        </button>
      </p>
      <p>
        Si buscabas ayuda, llamá al{' '}
        <a href="tel:08000767" className="link">
          0800 0767
        </a>
        , gratis, las 24 horas.
      </p>
    </div>
  );
}
