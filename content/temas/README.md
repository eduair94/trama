# Cómo se escribe una página de /temas

Un archivo por página: `content/temas/<dirección>.json`. Al llegar a `main` lo revisa `temas.yml` y, en la media hora
siguiente, el servidor lo trae, lo vuelve a revisar y lo publica. No se compila ni se reinicia nada.

El modelo exacto de cada campo y de cada bloque está en `lib/articles.ts`; los controles, en `pipeline/article-check.ts`.
El mejor ejemplo es una página ya publicada. Todas las piezas juntas: `e2e/temas/ejemplo-con-todas-las-piezas.json`.

## Antes de escribir

1. **Que alguien la busque.** El término principal va primero en `searches`; en `demand`, de dónde sale que se busca.
2. **Que no exista ya.** Buscá en `content/temas`, `content/concerns`, `content/benefits`, `content/services` y `lib/pages.ts`.
   Si el sitio ya lo responde, mejorá esa página o escribí sobre la parte que falta y enlazala.
3. **Que haya fuentes que se puedan leer.** Al menos dos, abiertas ese día. Primero lo oficial de Uruguay (IMPO, MSP, BPS, ASSE, INE),
   después OMS/OPS y servicios públicos de salud, después estudios. Un diario, un blog o una clínica privada no prueban nada.
   Si la fuente es de otro país, el texto lo dice.

Si no hay fuentes para responderlo bien, no se escribe: se elige otro tema.

## Qué tiene que tener

- La respuesta en `summary`, en una o dos frases que se entiendan solas.
- Lo que cambia en Uruguay: a dónde ir, qué se paga, qué plazo hay, qué dice la norma.
- Al menos una pieza que ayude más que un párrafo: tabla, gráfico, pasos, comparación, imagen.
- `unknowns`: lo que buscamos y nadie publica. Nunca «no hay»: «no encontramos».
- `related`: de una a seis páginas del sitio. Las de un trastorno, una adicción o un beneficio nombran a cambio esta.
  Una página para quien atiende lleva la categoría `profesionales` y nombra `/profesionales`: esa página la muestra sola.

## Lo que no pasa los controles

- **Una cifra sin cita.** Cada número del texto, de una tabla o de un gráfico está en una frase de `quotes`, copiada palabra por
  palabra de la fuente. No se calcula, no se redondea y no se convierte. Los de un gráfico salen de la fuente que nombra.
- Una parte sin ninguna marca `[^fuente]`, o una fuente que no se usa.
- Dosis, órdenes sobre la medicación, y decirle a quien lee que tiene algo.
- Suicidio o autolesiones sin `"sensitive": true`. Nunca método, lugar, nota ni causa única.
- Un enlace interno que no existe, o uno de afuera que no está entre las fuentes.
- Unidades de dosis (mg, ml, gotas) en un gráfico o una columna.
- Rayas largas, signos de exclamación y menos de 400 palabras o más de 3500.

Y lo que ningún control ve: que la frase citada diga de verdad lo que la página afirma. Eso lo lee una persona u otro agente.

## Texto

Español de Uruguay, de vos, frases cortas, sin tecnicismos sin explicar. Formato: `**fuerte**`, `[palabras](/ayuda)`, `[^fuente]`.
Se habla de personas, no de diagnósticos: «una persona con esquizofrenia». Nunca se nombra a alguien particular.

## Bloques

| Tipo                            | Para                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------- |
| `text`, `list`, `note`, `quote` | Párrafos, listas (`ordered`), un aviso aparte, una cita textual                  |
| `steps`, `timeline`             | Qué hacer en orden; qué pasó y cuándo                                            |
| `checklist`                     | Para llevar o preguntar                                                          |
| `compare`                       | De dos a cuatro opciones lado a lado                                             |
| `paths`                         | «Si te pasa esto, seguí por acá»                                                 |
| `questions`                     | Preguntas que se despliegan: lo importante no va sólo ahí                        |
| `facts`                         | De una a cuatro cifras grandes                                                   |
| `table`                         | Datos que se consultan; `null` es «sin datos», nunca 0; un número va como número |
| `bars`, `lines`                 | Comparar cantidades; ver cómo cambian (el eje empieza en 0)                      |
| `share`                         | Partes de un total que suman 100                                                 |
| `map`                           | Una cifra por departamento (tres o más), mejor por habitante que en total        |
| `image`                         | Archivo de `imagenes/`, con `alt` que la describa y `credit`                     |
| `help`, `emergency`             | La línea de ayuda; el 911 con señales                                            |
| `services`, `links`             | Fichas del directorio por su dirección; páginas del sitio o fuentes para seguir  |

En una celda van pocas palabras: una enumeración se lee mejor en una lista, al lado de la tabla.
Un gráfico dice en su título qué mide, de quién y de cuándo. Dos cifras que cuentan cosas distintas no van en el mismo gráfico.

## Imágenes

WebP, 1344 px de ancho, hasta 400 KB. Sirven para entender o acompañar; no se inventan fotos. Las hechas con IA son grabados de
dos tintas, como el resto del sitio, y su `credit` lo dice. Sin personas reales, marcas, texto adentro, pastillas ni gente
agarrándose la cabeza. Nada que muestre un método o una crisis.

## Comprobar

```bash
npx prettier --write content/temas
npm run temas -- --fuentes <dirección>   # controles y cada cita contra su fuente, por internet
npm run temas -- --cargar                # a la base local, para verla con npm run dev
```

## Cambiar una que ya está

Se corrige el archivo, con `checkedOn` de hoy y una línea en `updates` si cambió algo que alguien pudo haber leído. Si cambia de
dirección, la anterior va en `formerly`: sigue publicada hasta que la nueva pasa los controles. Borrar el archivo retira la página.
