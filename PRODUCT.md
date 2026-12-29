# Product

<!-- impeccable:product-schema 1 -->

> Aprobado por el responsable el 2026-12-24. Lo marcado _(inferido)_ es criterio de Claude.

## Platform

web

## Stack

Next.js, TypeScript, Tailwind con tokens propios y SQLite. Un solo servidor, búsqueda en español incluida y respaldo de un archivo.

## Users

- Profesionales de la salud mental de Uruguay (psiquiatras, psicólogos, enfermería, trabajo social, residentes): quieren enterarse en minutos de normativa, llamados, congresos, investigación y decisiones que afectan su trabajo.
- Personas afines y población general: quieren entender qué pasa con la salud mental en el país.
- Personas que buscan ayuda para sí o para alguien cercano, a veces en crisis, casi siempre desde el celular _(inferido)_.

## Product Purpose

Hub público de noticias y seguimiento de la salud mental en Uruguay. Reúne medios, organismos, sociedades científicas, investigación y redes sociales; la IA ayuda a clasificar, resumir y armar un boletín semanal. Éxito: que profesionales y público lo usen como referencia y que quien busca ayuda llegue a un canal real en segundos.

Incluye un directorio de servicios de salud mental y rehabilitación, y una guía de derechos y trámites para la persona, la familia y los profesionales. Informa: no recomienda. Sólo los centros con internación psiquiátrica (`/internacion`) llevan un puntaje, hecho con datos que cualquiera puede comprobar, con los criterios a la vista y el aviso de que no mide la calidad de la atención.

## Positioning

Sigue los compromisos en el tiempo (qué se prometió, quién, para cuándo, qué pasó), no solo la noticia del día _(inferido)_.

## Operating Context

Boletín semanal, consulta rápida en guardia o consultorio, llegada desde Google o WhatsApp a una nota suelta.

## Capabilities and Constraints

- Todo resumen enlaza a su fuente original; no se copian notas ni publicaciones completas.
- `/temas` responde lo que la gente busca en Uruguay sobre salud mental. La tarea diaria suma al menos dos páginas por día (pedido del responsable, 2026-12-25). Una página que no agrega nada a lo que el sitio ya dice, o sin fuentes que la prueben, no se publica: se elige otro tema.
- Contenido sobre suicidio: sigue las recomendaciones OPS/OMS para medios. Sin métodos, lugares, fotos ni causas simplificadas.
- No diagnostica, no recomienda tratamientos, no hay chatbot de apoyo emocional. El asistente `/asistente` (pedido por el responsable el 2026-12-25) informa con lo que publica el sitio y enlaza cada página; ante un posible peligro muestra los teléfonos y no contesta el modelo; si alguien pregunta por otra persona que se lastima, o no da más de cuidar a alguien, van los teléfonos arriba y la respuesta abajo (pedido el 2026-12-28). Quien pregunta elige quién escribe: la IA de Trama si la hay, Puter o su propia clave (pedido el 2026-12-26).
- Nunca se infiere información de salud de una persona identificable, y no se guarda ninguna con dos excepciones, cada una con su propio sí: las conversaciones con el asistente de quien tiene cuenta y pide guardarlas ahí, para seguirlas desde otro aparato (pedido por el responsable el 2026-12-26), que nadie lee; y la copia de una conversación, sin cuenta ni dirección de internet, si quien la tuvo deja que una persona la lea para corregir respuestas (pedido el 2026-12-28), que se borra a los 90 días o cuando diga que no. Sin esos sí quedan en su navegador, nadie las lee, no se miden y se borran en el momento.
- La cuenta es optativa: sirve para seguir temas y compromisos públicos, guardar notas, recibir avisos, manejar el boletín y, si se pide, seguir las conversaciones con el asistente. Leer no la necesita.
- `/trabajo` junta ofertas de trabajo en salud mental de Uruguay y avisa por correo a quien lo pide, sin cuenta (pedido por el responsable, 2026-12-29). Éxito: que haya gente usándolo, contado en avisos confirmados. No recibe postulaciones ni cobra por publicar.
- Responsable visible en el sitio: Eduardo Airaudo.
- Se publica sin revisión profesional, con un aviso visible en cada nota, hasta que haya quien revise. Los controles automáticos frenan lo que falla; el panel `/revision` marca lo revisado.

## Evidence on Hand

- Líneas confirmadas por MSP: 0800 0767 / *0767 (prevención del suicidio), 0800 1920 (apoyo emocional), 24 h, gratis.
- Cifras del MSP para 2025: 668 muertes por suicidio, tasa 19,16 cada 100.000. En 2024, 764 y 21,88 con la población recalculada (21,35 con la anterior).
- No hay testimonios, avales ni alianzas. No inventarlos.

## Product Principles

1. La ayuda está siempre a un toque.
2. Cada afirmación lleva a su fuente.
3. Seguir procesos, no perseguir titulares.
4. La IA escribe con controles; una persona responde por el sitio.
5. Mismo hecho, dos profundidades: lectura clara para todos, detalle técnico para profesionales.

## Accessibility & Inclusion

WCAG 2.2 AA como mínimo _(inferido)_. Lenguaje claro, español rioplatense, lectura cómoda en celulares básicos.
