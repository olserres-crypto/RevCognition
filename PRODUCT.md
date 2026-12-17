# RevCognition — PRODUCT.md

> **Nota de superficie.** Este repositorio es la **web de presentación** del producto que se está construyendo en `Growth_Engine/`. El producto subyacente es el mismo; este documento es una copia espejo del `Growth_Engine/PRODUCT.md` con el register ajustado a esta superficie.
>
> **Register efectivo aquí**: `brand` — la web es marketing/landing, el diseño ES el producto en este surface. Cualquier mención a "product UI" más abajo debe interpretarse como contexto del producto que esta web presenta, no de esta web.

## Register

**brand** (en este repositorio) — landing / marketing site para el producto RevCognition. La página presenta, no opera.

(Para el producto en sí, ver `Growth_Engine/PRODUCT.md` → register: product.)

## Users

> Puesto al día el 2026-12-16 (`B-2977`) con la ficha de marketing `Growth_Engine/.agents/product-marketing.md` v3 y la web publicada (`RevCognition` `origin/main` `1ad5ffa`). Si cambian, manda la ficha. Excepción: los precios (Modelo y ejemplos de voz) ya son los de P1378 (rama `carril-139-PWEB`), que se publican el día D; hasta entonces la web y la app cobran los anteriores.

**Primary user**: el socio director, socio fundador o gerente de un despacho o firma pequeña de servicios profesionales cuyos clientes llegan sobre todo por recomendación: abogados, asesorías y expertos contables, consultoras (incluidas RR. HH. y selección), agencias de comunicación, arquitectura. De 1 a 200 empleados, núcleo 11-50; prioridad a las pequeñas empresas. Es a la vez quien vende, quien decide la compra y quien aprueba los correos. No es técnico y no tiene tiempo para prospectar.

Mercado: prioridad Francia y francés (la campaña propia sale solo a Francia); la web y la app venden en español, inglés y francés, también a firmas españolas que prospectan fuera de España.

They want:
- Un canal propio de captación que no se pare cuando el socio se para.
- Que cada correo suene escrito por ellos y no salga nada sin su visto bueno (la IA investiga y redacta; ellos corrigen y aprueban).
- Una revisión de unos minutos al día, no una configuración constante.
- Ver qué entendió la IA de su web (perfil comercial / Company Brain) y poder corregirlo.
- Montar el envío (dominio, buzones, calentamiento) sin saber de técnica.

**Anti-user**: equipos de marketing de empresas de más de 500 empleados que compran stacks enterprise (integraciones, precio por asiento, paneles de gobierno); empresas grandes con equipo comercial y agencia; quien busca envío masivo sin revisar o reuniones garantizadas.

## Product purpose

Sustituir la recomendación como única fuente de clientes, la agencia de prospección (500-2.000 €/mes, sin ver lo que se envía) o la herramienta genérica (o eres técnico, o los mensajes salen sin contexto) por un solo flujo terminado:
1. Lee la web del cliente y entiende a quién vende (perfil comercial editable)
2. Encuentra empresas que encajan con su cliente ideal y localiza y verifica al contacto adecuado
3. Escribe un mensaje distinto para cada uno, con señales reales del prospecto y en su idioma, en una secuencia de hasta 4 correos
4. El usuario aprueba, corrige o descarta cada mensaje; la tanda siguiente recoge sus correcciones
5. Envía desde un dominio de envío dedicado (el principal nunca se toca), con 6 remitentes, SPF/DKIM/DMARC y calentamiento incluidos
6. Clasifica las respuestas y avisa; agenda con Cal.com

Modelo: pago por crédito, sin suscripción ni asientos (1 crédito = 1 persona nueva a la que llega el primer correo; los seguimientos no gastan; los rebotes devuelven el crédito; no caducan). Dominio de envío 20 € al año + packs de 80 / 400 / 800 € por 100 / 600 / 1.600 créditos (de 0,50 a 0,80 € por crédito); para empezar, 100 €. Hasta 50 personas nuevas al día a velocidad de crucero, a las que se llega de forma gradual. Antes de pagar, prueba gratis de 20 mensajes en 4 tandas de 5, sin tarjeta y sin enviar nada. No se prometen reuniones.

The product's truth: el socio conserva el criterio y el sistema pone las horas.

## Brand

**Name**: RevCognition (marca pública, en la app y en la web). «Growth Engine» queda solo como nombre interno del repositorio de la app.

**Tone**: editorial, calm, respectful of the user's time. Not playful, not corporate. Closer to Stripe Docs than Mailchimp. Numbers + names where possible. No exclamation marks. No "magic" claims.

**Voice anchors** (web copy en castellano — ver DESIGN.md sección "Voz y tono"):
- "Sin agencias. Sin perder el tiempo." → no "🎉 ¡Empieza ya!"
- "Dominio de envío: 20 € al año." → no "Precios competitivos a partir de…"
- "Ver mis 20 mensajes gratis" → no "Empieza tu prueba gratuita ya"
- "De 0,50€ a 0,80€ por crédito" → no "Ya nos usan más de 500 empresas" (no hay clientes citables: nada de cifras de uso inventadas)

## Anti-references

What we are NOT:
- **Not Lemlist / Apollo / Outreach** — those are tool collections; we're a single integrated workflow.
- **Not HubSpot** — too heavy, too configurable, too "platform-y". We're opinionated.
- **Not Clay** — they're a powerful workbench for ops people; we're a finished product for founders.
- **Not Mailchimp / Brevo** — those are broadcast email; cold B2B sales is a different game.

Visual anti-references (críticos para el AI slop test del audit):
- ❌ Purple-blue gradients (Apollo, Lemlist generic SaaS reflex)
- ❌ Hero metric tiles (the "12,847 emails sent ↑8.2%" template)
- ❌ Identical icon-card grids on every settings page
- ❌ Glassmorphism, neon, "premium dark" aesthetic
- ❌ Stock illustration mascots of paper planes / rockets / charts
- ❌ Mockups con chrome de macOS (los puntos rojo/amarillo/verde) — explícitamente prohibidos en EmailPreviewCard

## Strategic principles

1. **Approval-gated, not auto-pilot.** Nada sale sin el visto bueno del usuario mientras la aprobación esté activa, y lo está por defecto. Solo cuando ya ha aprobado a mano los primeros correos puede quitarla, si quiere (opcional; decisión del fundador F8 y textos de 1344A). Nunca "AI sends without you noticing" ni piloto automático por defecto.
2. **One canonical view per concept.** The Brain has one editor (not "Strategy" tab + "Identity" tab + "Voice" tab fragmented). The Approval Center is one screen.
3. **Daily rhythm > continuous configuration.** Tools that demand constant tweaking lose. We want a review of a few minutes a day and the rest happens.
4. **Surface real numbers, not vanity.** If we show "12 leads queued", they really are 12. Counts before progress bars before percentages before icons.
5. **Defer to existing user habits.** If they already have Calendly, accept Calendly. If they have a domain, transfer it. Don't force them into our walled garden.

## Design palette (existing tokens, do not invent new)

Para esta superficie web ver `DESIGN.md` (Editorial Moderno — RevCognition Design System). Tokens canónicos en `src/app/globals.css` bajo `@theme`. Tipografía: Fraunces (serif display) + Instrument Sans (body). Acento único: `warm` (#6366f1).

Surface convention en este repo: bandas alternadas `paper`/`surface`, contenedor `max-w-5xl`, eyebrow UPPERCASE en `warm` sobre cada sección. Lee como long-form post.
