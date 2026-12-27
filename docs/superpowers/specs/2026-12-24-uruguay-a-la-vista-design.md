# Uruguay a la vista: una familia visible para los tres sitios

Estado: publicado el 24/12/2026.

> **27/12/2026.** El responsable sumó Antojo (`antojate.uy`), que este diseño dejaba afuera: son cuatro sitios, en el orden Cambio
> Uruguay, Con la tuya, Trama, Antojo, y Antojo también lleva la franja. Trama ya está en `tramasalud.uy`. Lo de abajo es el diseño original.

## Para qué

Cambio Uruguay, Con la tuya, contribuyente y Trama son del mismo responsable y casi no se nombran entre sí. El pedido:
"una identidad común visible, una página que presente los 3".

Sale bien si quien está en cualquiera de los tres ve que hay otros dos, entiende en una línea qué hace cada uno y llega con un clic.

## Qué se construye

1. **La franja**, en todas las páginas normales de los tres sitios.
2. **La página** `https://cambio-uruguay.com/proyectos`, que los presenta.

Sale mal, aunque funcione, si:

- compite con "Pedir ayuda" en Trama;
- parece publicidad;
- hace saltar el contenido al cargar;
- da a entender avales o alianzas que no existen.

Queda afuera: enlaces por tema entre páginas (segunda etapa), cuentas o búsqueda compartidas, rediseño de los sitios, otros proyectos
(Antojo incluido) y cambios de dominio.

## Opciones consideradas

| Opción                                    | A favor                                           | En contra                                                                        |
| ----------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------- |
| **A. Página en Cambio Uruguay (elegida)** | Sin infraestructura nueva; Trama ya es subdominio | Puede parecer "de" Cambio Uruguay: va sin anuncios y con los tres al mismo nivel |
| B. Sitio propio                           | Neutral                                           | Un cuarto deploy para una sola página                                            |
| C. La misma página en los tres            | Nadie sale de su sitio                            | Texto triplicado que se desactualiza y contenido duplicado para Google           |

El responsable delegó la elección y se tomó la recomendada, A.

## La franja

```
◓ Uruguay a la vista    Cambio Uruguay   Con la tuya   Trama
```

- Mismas palabras, orden y símbolo en los tres; tipografía y colores de cada sitio.
- "Uruguay a la vista" enlaza a la página. Los otros dos sitios enlazan a su portada. El sitio actual es texto, no enlace, con
  `aria-current="true"` y una marca que no depende solo del color.
- Símbolo: medio sol sobre una línea de horizonte, SVG en línea, un color (`currentColor`), sin cara, `aria-hidden`. Decorativo.
- Es un `<nav>` con nombre accesible "Uruguay a la vista". Solo lleva nombres propios, así que no se traduce.
- Enlaces en la misma pestaña, sin UTM ni `nofollow`, iguales en los tres sitios.
- A 320 px pasa a dos renglones; nada se desplaza de costado. Cada enlace mide al menos 44 px de alto.
- Sale en el HTML del servidor, funciona sin JavaScript, no se cierra y no queda fija al desplazarse.

| Sitio          | Dónde va                                                                                                         | Dónde no va                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Cambio Uruguay | Primer elemento de `VMain` en `app/layouts/default.vue`, bajo la barra fija; por debajo de 960 px, antes del pie | Layout `widget`, rutas sin marco (`isBareRoute`) y `/ayuda-si-te-quedas-sin-techo-uruguay` |
| Con la tuya    | Antes de `<header class="topbar">` en `app/layouts/default.vue`                                                  | Páginas sin el layout normal                                                               |
| Trama          | Justo antes del pie, en `app/layout.tsx`                                                                         | `/ayuda`                                                                                   |

En las páginas para alguien en una urgencia no hay franja: nada distrae del teléfono.

## El banner que ya existe

La portada de Cambio Uruguay muestra Con la tuya en un banner que dice "Publicidad", con `rel="sponsored"` y UTM. Junto a la franja, la
misma página la presentaría como sitio hermano y como anunciante.

Propuesta, **a confirmar por el responsable**: el banner queda en su lugar, dice "Uruguay a la vista" en vez de "Publicidad" y pierde
`sponsored`. Conserva los UTM, para no cortar su medición. Se actualiza la prueba que hoy exige la etiqueta (`landmarks.test.ts`).

## La página `/proyectos`

Texto base (se puede pulir sin sumar afirmaciones):

> **Uruguay a la vista**
> Tres sitios independientes sobre Uruguay, con datos públicos y código abierto.
>
> **Cambio Uruguay. ¿Cuánto cuesta?** Compara el dólar en más de 40 casas de cambio y bancos, y precios de autos, viviendas y supermercado.
>
> **Con la tuya, contribuyente. ¿En qué gasta el Estado?** Permite buscar las compras públicas desde 2002 y leer qué se dijo en el Parlamento.
>
> **Trama. ¿Cómo está la salud mental?** Reúne noticias, datos y dónde pedir ayuda, y sigue lo que se prometió.
>
> **Dónde se cruzan**
>
> - Lo que el Parlamento decide sobre salud mental: Con la tuya lee las sesiones y Trama las usa como fuente.
> - Los recursos del Estado para prevenir el suicidio: la investigación está en Con la tuya; los datos y la ayuda, en Trama.
> - Cambiar de mutualista: la guía está en Cambio Uruguay; el directorio de psiquiatras, en Trama.
>
> **Quién los hace.** Eduardo Airaudo. El código de los tres está en GitHub.

- Los tres bloques tienen el mismo tamaño y jerarquía. Cada uno muestra su dominio y enlaza a su portada.
- Cada cruce enlaza a las páginas que nombra: `/parlamento` y `/investigaciones/suicidios-recursos` en Con la tuya; `/noticias`,
  `/datos`, `/ayuda` y `/psiquiatras` en Trama; `/cambiar-de-mutualista-uruguay` en Cambio Uruguay.
- Junto al cruce sobre suicidio va el enlace a `/ayuda` de Trama. Ese texto respeta la regla OPS/OMS de Trama. La investigación declara
  seguir las recomendaciones de la OMS y no describir métodos; una búsqueda de términos sobre el texto publicado no encontró ninguno.
- Sin anuncios: `/proyectos` entra en `NO_ADS` (`app/utils/ads.ts`). Tampoco lleva promos ni patrocinios.
- Usa los componentes y tokens de Cambio Uruguay. En el mapa del sitio y enlazada desde `/acerca`.
- Datos estructurados: `CollectionPage` con los tres `WebSite` y su autor. Sin una organización nueva.
- Se escribe en español; los demás idiomas siguen el mecanismo de traducción que ya usa ese sitio.

## Restricciones

- **Código propio en cada repo.** Son tres stacks (Nuxt con Vuetify, Nuxt, Next) y Trama no admite scripts de terceros. La lista (nombre, URL,
  orden) se copia en cada uno, en un solo archivo, con una prueba que la fija.
- **Aviso de salida de Cambio Uruguay.** `app/utils/externalNavigation.ts` muestra "Vas a salir de Cambio Uruguay" durante 10 segundos. Ya
  exceptúa los subdominios propios, Trama incluida; hay que exceptuar también `conlatuya.checkleaked.cc` y `tramasalud.uy`, con prueba.
- **Dirección de Trama.** Hoy es `trama.cambio-uruguay.com`. El PR 2 de Trama la muda a `tramasalud.uy`, y espera a que ese dominio resuelva.
  Se sale con la que funcione ese día, sin esperar la mudanza: el PR prevé redirigir la anterior. Cuando se mude, se cambia la constante en
  Cambio Uruguay y Con la tuya; en Trama su propia dirección sale de `SITE.url`.
- **No confundir** con `FamiliaNav` de Cambio Uruguay, que es la navegación entre directorios.
- **Medición en Trama.** Con permiso del lector, `components/measurement.tsx` cuenta todo clic a otro sitio como `source_open`, o sea, como
  fuente abierta. Los clics de la franja no son fuentes: no se cuentan, y no se suma un evento nuevo. Con prueba en
  `e2e/measurement.spec.ts`. Los otros dos sitios usan solo la analítica que ya tienen.
- **Trabajo en paralelo en Trama.** La rama `componentes-seo`, sin mergear, cambia `app/layout.tsx` y casi todas las páginas. La franja es un
  componente nuevo, una línea en el layout y la excepción de medición, para que el conflicto sea mínimo.

## Orden de salida

1. Cambio Uruguay: página, franja y excepción del aviso. En ese repo los PR se aprueban, mergean y despliegan solos, así que se abre
   cuando está terminado.
2. Con `/proyectos` respondiendo 200: Con la tuya (rama `master`) y Trama (rama `main`), en cualquier orden.

Cada uno sale por su CI y se puede revertir por separado.

## Cómo se comprueba

- Pruebas por repo: lista y orden, sitio actual sin enlace, rutas donde no va la franja; en Cambio Uruguay, además, `/proyectos` sin anuncios
  y sin aviso de salida hacia los hermanos.
- Trama: la suite e2e existente cubre la franja en todas sus páginas, y se suma que `/ayuda` no la tiene.
- En navegador, a 1440, 390 y 320 px, en claro y oscuro: contraste, foco con teclado, sin desborde y sin salto de contenido.
- Después de cada deploy, el sitio en vivo: los enlaces responden 200 y la franja se ve igual en los tres.

## A criterio de quien construye

Nombres de archivos y componentes, márgenes, tamaño del símbolo, disposición de los bloques en pantallas anchas y la marca visual del sitio
actual.

## Decisiones de Claude, para revisar

- El nombre "Uruguay a la vista".
- En Cambio Uruguay la franja va bajo la barra y no encima: la barra es fija y correrla obligaría a recalcular todo el layout.
- En el celular, la franja de Cambio Uruguay cierra la página. Arriba corría el primer aviso de `/alquileres-uruguay` más allá del límite que ese
  repo fija y prueba desde el reclamo del 22/12/2026.
- Sin franja en las páginas de urgencia.
- Franja sin UTM, para que el enlace sea idéntico en todos lados.
- Salir con la dirección actual de Trama, sin esperar `tramasalud.uy`.
- No medir los clics de la franja en Trama.
- Los enlaces por tema quedan para la segunda etapa.
