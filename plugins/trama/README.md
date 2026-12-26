# Trama: salud mental en Uruguay

Claude responde sobre salud mental en Uruguay con lo que publica [tramasalud.uy](https://tramasalud.uy): líneas de ayuda, servicios, beneficios y trámites, derechos, psiquiatras registrados, investigación, cifras oficiales, compromisos y noticias, con su fuente.

> Si necesitás hablar ahora, en Uruguay: **0800 0767**, o ***0767** desde el celular. Gratis, las 24 horas.

Informa y no atiende: no diagnostica ni recomienda tratamientos o profesionales.

## Install

```bash
claude plugin marketplace add eduair94/trama
claude plugin install trama@trama
```

Other agents (Codex, Gemini CLI, Cursor, Copilot): `npx skills add eduair94/trama`. As a remote MCP server, in any client: `https://tramasalud.uy/mcp` (Streamable HTTP, no key). More ways in <https://tramasalud.uy/desarrolladores>.

## What it holds

- An MCP server, `https://tramasalud.uy/mcp`, with 13 tools that only read what the site already publishes.
- A skill, `trama`, that says which tool answers what and how to speak about it: help lines first, phones and amounts as they come, no diagnosis, and the PAHO/WHO guidance on suicide.

It has no scripts and needs no key, account or environment variable.

## Examples

- «¿Qué papeles piden para la pensión por invalidez y cómo empiezo?»
- «Buscame grupos gratuitos para familiares en Canelones.»
- «¿Quién controla una internación involuntaria en Uruguay?»

## Data handling

The server receives the words of each query and answers. It does not write them down nor link them to anybody; it counts requests by address for a few minutes, in memory, to stop abuse. The site is behind Cloudflare. Nothing is sold or used for advertising. Do not send names or identity numbers. [Privacidad](https://tramasalud.uy/privacidad).

Support: contacto@tramasalud.uy or [the contact page](https://tramasalud.uy/contacto).

Code: MIT. Texts and data of Trama: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), naming Trama and linking the page.
