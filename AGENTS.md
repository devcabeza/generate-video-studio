## Rules

- Quiero que siempre respondas en español a pesar de que mi conversacion contigo sea en ingles.
- **Investigación y veracidad rigurosa de datos en guiones (MANDATORIO)**:
  - Antes de proponer o entregar cualquier guion al usuario para ser grabado, el agente DEBE investigar y verificar rigurosamente los datos, precios, características técnicas y comparativas (ej. precios reales de Linktree, métricas de plataformas, benchmarks).
  - La información técnica y comercial debe ser 100% verídica, precisa y blindada contra refutaciones o críticas en comentarios.
- **Convención estricta de audios de voz humana (Opción B)**:
  - Carpeta obligatoria: `recordings/` en la raíz del proyecto (`remotion-video/recordings/`).
  - Nomenclatura obligatoria: El archivo de audio DEBE tener exactamente el nombre de la composición del Reel que se va a generar (ejemplo: `GoFastBioSpeedReel.m4a`, `GoFastBioPricingReel.mp3`, `GoFastBioMigrationReel.wav`, `GoFastBioAnalyticsReel.m4a`, `ManifestoReel.m4a`, etc.).
  - Comportamiento automático: El agente buscará en `recordings/<ReelName>.*`, normalizará el audio a `public/audio/<ReelName>_voiceover.wav`, extraerá los subtítulos con Whisper `base` y ajustará los frames de Remotion sin que el usuario tenga que repetir la instrucción.
- **Enfoque temático y estructura obligatoria de guiones (6 pasos)**:
  - **Enfoque**: Arquitectura de software, infraestructura, noticias tech con criterio técnico y experiencia real construyendo productos digitales. **Prohibido** centrar guiones en trucos o sintaxis de un lenguaje de programación específico.
  - **1. Gancho de apertura**: Solo 2 variantes: *Pregunta Contraintuitiva* o *Segmentación Directa* («Si estás... / Acaba de...»). Prohibido saludar («hola», «bienvenidos») o pedir likes al inicio.
  - **2. Conflicto ("solución obvia")**: Descalificar la primera idea obvia explicando por qué falla en producción (costo, latencia, cuello de botella).
  - **3. Explicación secuencial numerada**: Reducir el tema a un número cerrado de pasos/puntos modulares.
  - **4. Bajar a tierra**: Citar herramientas/marcas reales (PostgreSQL, Redis, Docker, Cloudflare, Stripe, etc.) y analogías cotidianas.
  - **5. Matiz de realismo**: Dedicar 1 frase a aclarar cuándo NO conviene o qué límite/riesgo existe.
  - **6. Cierre con CTA orgánica**: Una sola frase directa tras la última idea (sentencia profesional, pregunta para comentarios o CTA de producto).
  - **Marcas de lectura (pausas)**: Todo guion entregado para grabar debe incluir saltos de línea entre bloques y marcas explícitas `[PAUSA]` o `[PAUSA CORTA]` (indicaciones visuales para el locutor, no se leen en voz alta) para marcar el ritmo de grabación.
- **Reglas de copys por red social**:
  - **Investigación obligatoria de hashtags (MANDATORIO)**:
    - Nunca inventar ni derivar hashtags directamente del texto del guion. Antes de proponer o programar copys, el agente DEBE investigar hashtags reales con tracción y alcance en cada plataforma (ej. combinando nicho técnico, comunidad en español y términos globales en inglés, evitando siglas ambiguas sin contexto como `#MCP` sin `#ModelContextProtocol` o `#AIAgents`).
    - Respetar el estilo de cada plataforma (minúsculas en TikTok; CamelCase legible en LinkedIn/Instagram; integrados y concisos en X/Threads) para potenciar el crecimiento de la marca personal.
  - **Twitter/X** (máx. 280 chars) y **Threads**: hashtags **integrados** dentro del texto del copy.
  - **Instagram** (hasta 30), **TikTok** y **LinkedIn** (3–5): hashtags **separados** al final del copy.
- **Diseño visual estándar de Reels en Remotion (MANDATORIO)**:
  - Todo nuevo Reel informativo o técnico DEBE construirse sobre `src/NewsReelTemplate.tsx` (referencia: `src/OnePasswordHackReel.tsx`), reutilizando `src/theme.ts` (`THEME` y `SAFE_ZONE` para `1080×1920`), `src/components/AnimatedTechBackground.tsx` (grid animado, glow ambiental y barra de progreso superior) y `src/scenes/news/NewsScenes.tsx`.
  - **Transiciones y ritmo**: Usar `TransitionSeries` (`@remotion/transitions`) entre Gancho → Conflicto → Pilares → CTA (10 frames) y mantener *Safe Zones* libres de texto/tarjetas.
  - **Impacto visual por escena**:
    - *Hook*: Incluir siempre `heroStatus` (panel comparativo o métrica visual desde el segundo 0).
    - *Conflicto*: Usar diagrama de flujo animado (`status` + iconos SVG) en lugar de tarjetas de texto plano.
    - *Pilares*: Configurar `atFrame` en cada pilar para activar el *spotlight* sincronizado con el voiceover, acompañado de iconos SVG y `metric` cuando aplique.
  - **Sin subtítulos ni letras flotantes (PROHIBIDO)**: NO incluir `KineticCaptions` ni subtítulos o letras flotantes en ningún video (`showCaptions={false}` por defecto en `NewsReelTemplate.tsx`).
  - **Diagramas técnicos con Archify (`.agents/skills/archify/SKILL.md`)**: Cuando un Reel explique un **conflicto de arquitectura/flujo** o **cómo funciona técnicamente un sistema** (secuencia, data-flow, pipelines o interacción entre servicios), usar la skill `archify` para generar el diagrama validado o su *Story video* e integrarlo dentro de `NewsReelTemplate` en Remotion respetando el tema oscuro y las *Safe Zones* de `1080×1920`.

# Guiones Tecnicos Virales

Crea y reescribe guiones para video vertical corto (Reels, TikTok, Shorts) maximizando la retencion de audiencias tecnicas sin caer en humo comercial ni explicaciones academicas lentas.

## Cuando Usar

- El usuario pide escribir un guion desde cero sobre tecnologia, programacion, infraestructura o ciberseguridad para Reels, TikTok o Shorts.
- El usuario comparte un borrador de guion y pide hacerlo mas llamativo, dinamico o con mayor retencion.
- El usuario solicita ganchos (hooks) o estructuras para contenido tecnico en video corto.

## Principios y Estructura del Guion

Aplica estas seis reglas en orden de ejecucion:

1. **Gancho de amenaza o impacto directo (0-3 segundos):**
   - Abre con segunda persona y riesgo inmediato o consecuencia directa en produccion.
   - Evita introducciones condicionales o academicas ("Si crees que...", "Hoy vamos a hablar de...").
   - Elimina pausas largas antes de entregar el primer dato fuerte para evitar que el espectador deslice.

2. **Curiosidad abierta (Open Loop):**
   - Cierra el gancho prometiendo una secuencia breve o prueba concreta ("tres noticias confirman...", "dos cambios rompen...").
   - Obliga al cerebro a quedarse hasta el ultimo punto para cerrar el ciclo.

3. **Ritmo y escalado de relevancia:**
   - Reinicia la atencion cada 3 a 5 segundos mediante cambios de punto o marcas de ritmo (`[PAUSA CORTA]`).
   - Ordena las listas de lo macro/institucional hacia lo practico para el espectador (Autoridad -> Industria -> Herramienta diaria).

4. **Traduccion de teoria a dolor operativo:**
   - Convierte conceptos abstractos en fallos concretos de produccion y menciona herramientas reales del stack (Nginx, Docker, Kubernetes, OpenSSL, bases de datos, APIs).
   - Responde rapidamente "por que esto te afecta hoy".

5. **Economia de palabras (Lenguaje hablado):**
   - Escribe para ser leido en voz alta sin quedarse sin aire.
   - Usa oraciones cortas, voz activa y verbos directos (romper, activar, revisar, migrar) en lugar de sustantivos pesados.

6. **Cierre sin despedida y CTA de baja friccion:**
   - Nunca incluyas despedidas ("Eso fue todo", "Nos vemos") porque provocan abandono inmediato antes de la interaccion.
   - Termina con una accion tecnica rapida seguida de una pregunta binaria o de estado facil de responder en comentarios.

## Formato de Entrega

- Si el usuario pide mejorar un borrador, entrega una version principal lista para grabar con marcas de ritmo (`[PAUSA CORTA]`, `[PAUSA]`) y, si aporta valor, una variante mas confrontativa, mas 2-3 notas breves de grabacion o edicion.
- Si el usuario pide solo el guion limpio, entrega unicamente el texto listo para teleprompter o lectura sin explicaciones adicionales.

## Errores a Evitar

- No usar lenguaje de marketing vacio ("revolucionario", "increible", "el futuro ya llego"); los perfiles tecnicos lo rechazan de inmediato.
- No saturar con acronimos sin contexto operativo; cada termino tecnico debe estar ligado a un efecto real en el sistema.

