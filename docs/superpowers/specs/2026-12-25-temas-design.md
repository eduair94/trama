# Temas: páginas nuevas todos los días, sin volver a compilar

Estado: el responsable pidió el sistema el 2026-12-25 y dejó el cómo a criterio de Claude.

## Para qué

Que la tarea diaria del OMEN 15 publique al menos dos páginas por día sobre lo que la gente busca en Uruguay acerca de salud
mental, y que esas páginas sirvan de verdad a quien llega desde un buscador.

Sale mal, aunque funcione, si publica páginas flacas o repetidas, cifras que ninguna fuente dice, consejos médicos, o si cada
página obliga a compilar y reiniciar el sitio.

## Opciones consideradas

| Opción                                       | A favor                                                                     | En contra                                                          |
| -------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **A. JSON en el repo, cargado a la base**    | Historial, reversión y revisión de git; sin clave ni entrada nueva al sitio | Tarda hasta media hora en verse                                    |
| B. `POST /api/temas` con una clave           | Se ve al instante                                                           | Otra puerta de escritura en producción; el único rastro es la base |
| C. Páginas en TypeScript, como `/trastornos` | Ya existe                                                                   | Compila y reinicia el sitio dos veces por día                      |

Elegida: A.

## Cómo funciona

1. Un archivo por página: `content/temas/<slug>.json`; las imágenes, en `content/temas/imagenes/*.webp`.
2. El trabajo `collect` de box13, cada media hora, pide a GitHub la lista de archivos de `main`, baja los que cambiaron,
   comprueba que sean esos bytes, les pasa los controles y los guarda en SQLite. Lo que no pasa no se publica y se avisa.
3. `/temas` y `/temas/<slug>` se arman desde la base con los bloques de `components/articles/`.
4. Un cambio que sólo toca `content/temas/` no corre la CI entera ni despliega: corre `temas.yml`, con los mismos controles.

## Límites

- Sin JavaScript propio: los gráficos se dibujan en el servidor (d3-scale y d3-shape) y cada uno trae su tabla.
- Cada cifra tiene que estar en una frase textual de una fuente; antes de publicar se comprueba que la frase esté en la página.
- Sin dosis, sin autodiagnóstico, sin métodos: los mismos controles que las notas.
- Leer un tema dice algo de la salud de quien lee: `/temas` no se mide nunca.
