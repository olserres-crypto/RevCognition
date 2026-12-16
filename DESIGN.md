# Editorial Moderno — RevCognition Design System

Sistema de diseño para productos B2B serios que quieren verse como artículos de publicación, no como landing pages SaaS. La prospección es un oficio, no un "growth hack"; la marca lo refleja.

## Tesis

Cuatro decisiones fundacionales:

1. **Una sola sans.** Instrument Sans en todo: display, body y wordmark. La jerarquía la hacen el peso, el tamaño y el color — nunca el cambio de familia. Una segunda familia añade peso de descarga y una decisión más que mantener, a cambio de un contraste que el tamaño ya da.
2. **Paleta monocroma con un acento cromático.** Seis tonos neutros + un solo indigo warm. Todo lo que quiere atención usa warm; todo lo demás se apaga.
3. **Ritmo editorial, no de dashboard.** Bandas alternadas paper/surface, contenedor `max-w-5xl`, eyebrow UPPERCASE sobre cada sección. Lee como un long-form post.
4. **Voz directa, negación honesta.** "Sin agencias. Sin perder el tiempo." No hay "AI-powered", no hay hype. Precios son precios, tiempos son tiempos.

## Tipografía

**Fuente**
- `--font-sans`: **Instrument Sans** (Google Fonts), pesos 400/500/600. Única familia.
- Cargada en `src/app/[locale]/layout.tsx` vía `next/font/google` con `display: swap`.
- `letter-spacing` según el tamaño (`globals.css`, B-2447): h1 `-0.035em`, h2 `-0.025em`, h3 `-0.015em`. Cuanto más grande, más cerrado. Es lo único que los distingue a nivel de regla: la familia la heredan del `body`.
- ⚠ **La variable de `next/font` va en `<html>`, no en `<body>`.** El `@theme` de Tailwind v4 emite `--font-sans: var(--font-instrument-sans), …` dentro de `:root`; si la variable solo existe en `<body>`, la sustitución falla ahí arriba, `--font-sans` queda inválida y **todo el sitio cae al `ui-sans-serif` del preflight sin avisar**. Fue el estado de producción hasta el 28-jul-2026.

**Escala**

| Nivel | Clases | Familia | Peso | Uso |
|-------|--------|---------|------|-----|
| Display XL | `text-4xl sm:text-5xl lg:text-5xl font-medium leading-[1.08]` | sans | 500 (2.ª línea 400 en `slate`) | H1 hero (único por página). La jerarquía interna la dan dos pesos CARGADOS (500/400) y el color, no un 300 que no existe (B-2447). **Excepción deliberada: en `lg` baja un escalón (48px), no sube a `text-6xl`.** El hero vive en `lg:grid-cols-2`, así que su medida útil son ~456px (`max-w-5xl` − `px-6` − `gap-16`, partido en dos), no los ~976px del resto de la página. A 60px entran ~15 caracteres por línea y el titular parte en seis; a 48px entran ~19 y parte en cuatro, y las dos columnas se equilibran. Es **medida, no estética**: donde un H1 ocupa el ancho completo, `text-6xl` es correcto (p. ej. la cita de `Founder.tsx`, `max-w-3xl` a ancho completo). No "corregir" de vuelta. |
| H2 | `text-3xl sm:text-4xl` | sans | 400 | Título de sección |
| H3 | `text-xl` | sans | 400 | Subtítulo en card o paso |
| Lead | `text-lg sm:text-xl` | sans | 400 | Subtítulo del hero |
| Body | default (`text-base`) | sans | 400 | Texto corrido |
| Meta | `text-sm` | sans | 400 | Descripciones de card |
| Micro | `text-xs` | sans | 400 | Metadatos, email chrome |
| Eyebrow | `text-sm font-semibold uppercase tracking-widest` | sans | 600 | Sobre cada H2, color `warm` |

**Pesos disponibles: 400/500/600.** No hay 300 ni 700 cargados: `font-light` cae al 400 y `font-bold` (o un `<strong>`/`<b>` sin clase) hace que el navegador **sintetice** una negrita falsa a partir del 600. Por eso el código no usa ninguna de las dos (`grep -rn "font-light\|font-bold" src` = 0 desde B-2447); un `<strong>` lleva siempre `font-semibold` o `font-medium`. Si algún día se quiere otro peso, hay que añadirlo a los `weight` de `Instrument_Sans` en `src/app/[locale]/layout.tsx` y comprobar que la familia lo ofrece — no basta con poner la clase.

## Color

Tokens en `src/app/globals.css` bajo `@theme`.

| Token | Hex | Uso |
|-------|-----|-----|
| `paper` | `#f4f4f2` | Fondo default, card default |
| `surface` | `#ebebea` | Bandas alternas, píldora |
| `ink` | `#1a1a1a` | Texto primario, heading, borde CTA secundario |
| `warm` | `#4f52e0` (antes `#6366f1`, B-2966: contraste AA) | Acento — wordmark "Rev", eyebrow, link, CTA primario |
| `warm-hover` | `#4f52e0` | Hover de warm |
| `slate` | `#4a5568` | Texto body secundario |
| `slate-light` | `#5c687a` (antes `#718096`, B-2966) | Texto tertiary/meta |
| `border` | `#e2e2e0` | Dividers, bordes de card |

**Reglas de uso**

- **warm es escaso.** Un CTA primario por sección. Un acento cromático por heading. Tres `warm` en la misma pantalla = demasiado.
- **ink nunca con gradientes o shadows complejos.** Es plano.
- **Card backgrounds**: `paper` por defecto dentro de secciones `surface`, o cuando la card es un contenedor del sistema. `white` (#fff) solo cuando la card representa un artefacto externo (el email de `HeroSequence`).

## Wordmark — "RevCognition"

- "Rev" — Instrument Sans, `font-normal` (400), color `warm`.
- "Cognition" — Instrument Sans, `font-medium` (500), color `ink`.
- El contraste es **400 vs 500** (más el color). Hasta B-2447 `Logo.tsx` pedía `font-light`, que rendía igualmente 400 porque no hay 300 cargado: el cambio de clase no cambia el aspecto, solo deja de mentir. El documento describe lo que hace `Logo.tsx`, que es quien manda.
- Sin espacio entre las dos palabras (se leen como una).
- `letter-spacing: -0.03em`, `leading-none`.

Tamaños: `nav` (17px), `md` (24px), `lg` (36px). Componente: `src/components/ui/Logo.tsx`.

**No hacer:**
- No usar el wordmark sobre fondos cromáticos que compitan con `warm`.
- No romper el contraste de pesos entre "Rev" y "Cognition".
- No reintroducir una familia serif para el wordmark ni para los encabezados (decisión del arquitecto, 28-jul-2026).
- No aplicar uppercase al wordmark.

## Layout y ritmo

- **Contenedor**: `max-w-5xl mx-auto px-4 sm:px-6`. El sitio es long-form, no dashboard.
- **Ritmo vertical**: `py-16 sm:py-24` por sección. Uniforme.
- **Bandas**: secciones `paper` y `surface` se alternan (dos bandas consecutivas del mismo color apilan sus `py-24` y se leen como un bloque desaparecido — bug corregido 2026-07-09). Actualmente (home): Hero (paper) → Problem (surface) → HowItWorks (paper) → FeaturesGrid (surface) → Pricing (warm/25) → Trust (paper) → Founder (surface) → CtaFinal (paper) → Footer (border-top sobre paper). Al insertar una sección nueva, re-verificar la alternancia completa aguas abajo.
- **Radios**: `rounded-lg` para botones, `rounded-xl` para cards, `rounded-full` para píldoras y números de paso.
- **Breakpoints**: `sm` (640px) es el quiebre principal; `lg` (1024px) reserva layouts dos-columnas (Hero).

## Componentes

### Button — `src/components/ui/Button.tsx`

Variantes actuales:
- **primary** — gradiente vertical indigo 500→600, texto blanco. CTA principal.
- **secondary** — borde ink 1px + texto ink. CTA secundario.

Variantes también disponibles en `Button.tsx` (antes figuraban como pendientes en TODOS.md):
- **warm-solid** — fondo warm plano, texto blanco. Para cards con borde warm (featured pricing).
- **ink-solid** — fondo ink plano, texto paper. Para cards default con CTA firme.

Padding base: `px-6 py-3`. Tipografía: `font-semibold text-base`. Focus: `focus-visible:ring-2 focus-visible:ring-offset-2`.

Presión (B-2447): `motion-safe:active:scale-[0.97]` con la curva `--ease-spring` en la base, y un `active:` de color por variante. El feedback llega al presionar, no al soltar; con `prefers-reduced-motion` no hay escala y queda el cambio de color. Los botones de icono del `Nav` y el selector de idioma llevan solo el `active:` de fondo.

### Nav — `src/components/sections/Nav.tsx`

`sticky` con la clase `.nav-material` (`globals.css`): fondo `paper` al 72 % con `backdrop-filter: blur(20px) saturate(180%)` y un borde que se desvanece (`::after` en degradado de 12px) en lugar de una línea dura. Es estructura, no glassmorphism decorativo. Con `prefers-reduced-transparency: reduce`, o sin soporte de `backdrop-filter`, el fondo es `paper` opaco. Selector de idioma (`LanguageSwitcher`) en la barra (≥ `sm`) y en el cajón móvil, con 40px de alto de zona táctil (el ancho no crece: la barra va justa a 640px).

### Eyebrow

Patrón repetido en cada sección sobre el H2:

```tsx
<p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-warm)] mb-4">
  Cómo funciona
</p>
```

Regla: uno por sección. Máximo 3-4 palabras. Siempre en `warm`.

### Card

Base: `bg-[var(--color-paper)] border border-[var(--color-border)] rounded-xl p-6 sm:p-7`.

Featured variant (Pricing):
`border-[var(--color-warm)] bg-[var(--color-warm)]/5 ring-1 ring-[var(--color-warm)]/20`.

### Paso numerado (HowItWorks)

Círculo `w-10 h-10` con `border-2 border-warm`, texto warm `font-semibold`. Connector `w-px bg-border` entre pasos. El número es la jerarquía.

### HeroSequence — `src/components/ui/HeroSequence.tsx`

(Antes `EmailPreviewCard.tsx`, que ya no existe.) Mockup editorial de un email generado, en la columna derecha del hero: señal detectada → el correo se redacta → pendiente → aprobado, una sola vez. El servidor trae el estado FINAL; la secuencia solo se reproduce si al hidratar la columna sigue en `opacity:0` (dentro del retardo de `.hero-rise`), para no parpadear en dispositivos lentos. Tarjeta `bg-paper-deep` con borde `border` y `shadow-md`. Header con `De:/Para:/Asunto:` en `text-xs`, sin chrome imitativo de cliente de correo (mac window dots están prohibidos). Body con tipografía del sistema.

## Motion

Librería: **framer-motion**.

**Principios:**
- Entrada por scroll con `<Reveal>` (`src/components/ui/Reveal.tsx`: `x`/`y`, `delay`, `duration`; margen `-40px`, una vez). No `motion.* initial={{opacity: 0}} whileInView`: pinta `opacity:0` en el HTML (B-2463).
- Transform: fade + translate de 16-20px (y o x).
- Duración 0.35-0.4s, ease-out o default.
- Stagger 0.08-0.12s entre elementos.
- **Una sola animación por viewport entry**. No animar color + rotate + scale simultáneamente.

**Reduced motion (hecho):** `MotionConfig reducedMotion="user"` en `src/components/providers/MotionProvider.tsx` para framer-motion, y `@media (prefers-reduced-motion)` en `globals.css` para lo que es CSS.

**El contenido de la primera pantalla no se oculta nunca desde el servidor (B-2447).** Nada de `initial={{opacity: 0}}` en el H1, el lead ni los CTA del hero: el servidor no conoce `prefers-reduced-motion` (`useReducedMotion()` devuelve `null` en SSR), así que `initial={reduce ? false : "hidden"}` **sí** sale como `style="opacity:0"` en el HTML, y el H1 (el LCP) queda en blanco hasta hidratar. Si algo del primer pliegue entra animado, que sea en CSS (`.hero-rise`), que termina visible sin JS. Comprobación: `npm run build && npm run check:hero-ssr`. **Lo mismo vale para toda la página (B-2463):** las entradas por debajo del pliegue van por `<Reveal>`, que sale visible del servidor y solo oculta en cliente, sin reduced-motion y si el elemento sigue por debajo de la pantalla al hidratar. `check:hero-ssr` falla con cualquier `opacity:0` en línea o clase `opacity-0` (sin variante) en el HTML de la home (`--page fichero.html` para rutas dinámicas como /producto).

## Voz y tono

**Principios:**
- **Concreta antes que aspiracional.** "0,80€ por prospecto" > "precio competitivo". "10-15 minutos" > "setup rápido".
- **Negación honesta como gancho.** "Sin agencias. Sin perder el tiempo." Establece qué NO hace antes de qué sí.
- **Precios son precios.** Sin asteriscos. Sin "a partir de". "Dominio de envío: 20€. Se paga una sola vez."
- **Transparencia sobre el estado.** "Beta cerrada · 2 fundadores" — no esconder tamaño. La transparencia es la validación.
- **Sin hype words.** No "AI-powered", "revolutionary", "game-changing", "next-gen". Si hay un LLM dentro, se dice "Un LLM combina…" (concreto).
- **Español castellano**, no neutro. "a medida", "propuesta", "tono". No "customizado".

**No escribir:**
- "Unlock the power of…"
- "Your all-in-one solution for…"
- "Welcome to RevCognition"
- Cualquier frase que funcione igual para tres productos distintos.

## Estados

### Loading (botón)

Texto cambia a contexto específico ("Redirigiendo…"). `disabled={true}` + `disabled:opacity-60 disabled:cursor-not-allowed`. Patrón canónico en `src/components/sections/Pricing.tsx:107-115`.

### Error (checkout, formularios)

*Pendiente de implementación — ver TODOS.md.* Patrón a aplicar:

- Inline debajo del botón o campo, nunca modal ni `alert()`.
- Eyebrow `text-xs font-semibold uppercase tracking-widest` en rojo (`#c53030` o `text-red-700`).
- Mensaje en `text-sm` sobre `paper` (no fondo rojo).
- Acción de recuperación concreta ("Reintentar" o "Escríbeme a olivier.serres@revcognition.com").
- **Prohibido**: `alert()`, `confirm()`, `prompt()` nativos.

### Empty

El sitio marketing no tiene estados vacíos. Si en el futuro hay dashboard: empty states son features, no "No items found". Cada uno con warmth + primary action + contexto.

## Social proof

La prueba social se hace con la **firma del fundador** bajo los CTA del hero (monograma de iniciales, sin foto, P465 10a; nombre y una frase comprobable de `founder.paragraph3`) y **tres hechos comprobables** que ya están en Trust (UE, solo B2B con su base jurídica, baja en cada correo), **no con case studies ficticios**. (El `ValidationBadge` que citaba esta sección no existe en `src/`.) El componente `UseCases` se eliminó explícitamente para evitar fabricar credibilidad (seguía en la home hasta B-2228, retirado del código el 2026-10-10). Cuando haya clientes reales con permiso para citar, se reincorporará con nombres reales.

## Accessibility baseline

- `lang="es"` en `<html>` ✓
- `focus-visible:ring-2 focus-visible:ring-offset-2` en todo elemento interactivo ✓
- `prefers-reduced-motion` respetado ✓ (§Motion)
- `prefers-reduced-transparency` respetado en el Nav ✓
- Skip-to-content link — TODO
- Touch targets mínimo 44px (Button default `py-3` ≈ 46px con `text-base`) ✓
- Contraste WCAG AA: `ink` sobre `paper` ✓, `slate` sobre `paper` ✓, `slate-light` sobre `paper` ✓ (5,1:1, B-2966)
- Semántica: `<nav>`, `<main>`, `<section>`, `<footer>` ✓
- Emoji o elementos decorativos: `aria-hidden="true"` obligatorio.

## Responsive

**Breakpoints principales**

- **< 640px** (mobile): layout vertical, nav con hamburger y cajón. El hero muestra la columna de producto (`HeroSequence`) **debajo** de los CTA y la firma, fuera del primer pliegue, para que la primera pantalla no sea solo texto (B-2447).
- **640-1024px**: grids `sm:grid-cols-2` o `sm:grid-cols-3`, sección padding `sm:py-24`. Hero en una columna, producto debajo.
- **≥ 1024px**: Hero dos columnas, producto a la derecha.

**Nav móvil (implementado en `Nav.tsx`)**

- Botón hamburger visible < `sm`, alineado al lado del CTA "Acceder a la App".
- Drawer slide-in desde la derecha, fondo `paper`, 80% ancho de viewport.
- Links en `text-2xl`, uno por línea, padding vertical ≥ 48px por link.
- Cierre con tap outside + botón X + tecla Escape.

## Do's & Don'ts

**Do**
- Usar el eyebrow pattern en cada sección nueva.
- Mantener `max-w-5xl` como tope. Full-bleed solo para Nav y Footer.
- Alternar `paper` / `surface` para ritmo. Tres bandas `paper` seguidas rompen el pulso.
- Una sola sans (Instrument Sans) en display y en body; la jerarquía la hacen peso, tamaño y color. Nunca serif (ver §Tesis, punto 1).
- Un CTA primario por viewport. Dos CTAs = uno primario + uno secundario.

**Don't**
- No introducir un nuevo color hex sin añadirlo a `globals.css`.
- No usar `alert()`, `confirm()`, `prompt()` nativos.
- No centrar todo. El sitio es left-aligned editorial.
- No usar 3-column feature grids con iconos en círculos.
- No añadir emoji como decoración de sección.
- No usar gradientes de background. Gradientes solo en CTAs primarios.
- No usar `system-ui` como display font.
- No meter `rotate`, `scale > 1.05`, o `spin` en animaciones de entrada. Solo `opacity` + `translate`.

## Referencias

- Tokens: `src/app/globals.css`
- Wordmark: `src/components/ui/Logo.tsx`
- Button: `src/components/ui/Button.tsx`
- Cargado de fuentes: `src/app/[locale]/layout.tsx` (`src/app/layout.tsx` solo pasa `children`)
- Ritmo de sección canónico: `src/components/sections/Problem.tsx`, `HowItWorks.tsx`, `Pricing.tsx`
