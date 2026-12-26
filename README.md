# Trama
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-eduair94-trama-cafd377d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-eduair94-trama-cafd377d)


Noticias de salud mental en Uruguay y seguimiento de lo que se prometió: quién, qué y para cuándo.

**Sitio:** https://tramasalud.uy

> Si necesitás hablar ahora: **0800 0767**, o ***0767** desde el celular. Gratis, las 24 horas, todos los días.

## Qué hace

- **Noticias.** Un hecho, una nota, con enlaces a todas sus fuentes, en dos versiones: en claro y para profesionales.
- **Tratamientos.** Decisiones oficiales sobre tratamientos de salud mental: qué se autoriza, qué se cubre y cómo se indica.
- **Seguimiento.** Compromisos públicos con responsable, plazo y prueba de cumplimiento.
- **Ayuda, Datos y Boletín.** Líneas oficiales y cómo atenderse; series con su fuente; un resumen los viernes.

Los textos los escribe una IA con controles automáticos. Todavía no los revisa un profesional de la salud, y el sitio lo dice en cada nota. El método completo está en [Cómo trabajamos](https://tramasalud.uy/como-trabajamos).

## Usarlo desde una IA o un programa

Todo se puede consultar sin clave: servidor MCP en `https://tramasalud.uy/mcp`, [API](https://tramasalud.uy/api/openapi.json) y una skill para agentes.

```bash
claude plugin marketplace add eduair94/trama && claude plugin install trama@trama   # Claude Code
npx skills add eduair94/trama                                                        # Codex, Cursor, Copilot y otros
```

Los demás clientes: [tramasalud.uy/desarrolladores](https://tramasalud.uy/desarrolladores).

## Colaborar

No hace falta programar. Podés [abrir un aviso](https://github.com/eduair94/trama/issues) para:

- avisar un error, un teléfono que cambió o un dato viejo;
- mandar el documento que prueba que un compromiso se cumplió;
- proponer una fuente.

No mandes datos de salud de nadie. Los avisos son públicos.

Lo que se edita a mano está en [`content/`](content): compromisos (`processes.ts`), ayuda (`help.ts`), series (`series.ts`) y correcciones (`corrections.ts`). Cada dato lleva su enlace oficial.

## Correrlo

Necesita Node 24 o más nuevo.

```bash
npm install
cp .env.example .env
npm run dev                          # http://localhost:3000
npm run build:jobs
node --env-file=.env dist/jobs.mjs collect triage write
```

`collect` anda sin claves. `triage` y `write` necesitan un modelo de lenguaje: ver `.env.example` y `pipeline/ai.ts`.

```bash
npm run typecheck && npm test        # sin red
npm run build && TRAMA_DATA=./data/e2e npm run e2e   # accesibilidad y uso en un navegador
```

Cómo está armado y qué reglas seguir: [AGENTS.md](AGENTS.md). Cómo se publica: [deploy/box13/README.md](deploy/box13/README.md).

## Licencia

Código: [MIT](LICENSE). Textos y datos propios: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Las citas son de sus autores.
