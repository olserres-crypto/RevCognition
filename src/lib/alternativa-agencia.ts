// B-2973: textos de «alternativa a una agencia de prospeccion» en es (agencias de Espana) y en (agencias
// del Reino Unido). Salen de los borradores aprobados por el arquitecto (1718A) con los cambios de LEGAL
// del 21-dic-2026 (revision `2026-12-21_revision-LEGAL_paginas_alternativa_agencia_ES_EN.md`, BZ-131 §3,
// BZ-132, BZ-133) y la decision 1815A. Ninguna agencia se nombra (1426A, BZ-088). NO se cambia una frase
// sin pasar por LEGAL ("Cualquier cambio de frase posterior pasa antes por LEGAL", revision §6).
// Precios de RevCognition: cifras de src/lib/packs.ts. Cifras de las agencias: copias fechadas del 21-dic-2026.

export type Block =
  | {t: "p"; lead?: string; text: string}
  | {t: "h2"; text: string}
  | {t: "table"; head: string[]; rows: string[][]; note?: string}
  | {t: "ul"; items: string[]; after?: string}
  | {t: "pricing"}
  | {t: "trial"};

export type AgencyDoc = {
  path: string;
  title: string;
  description: string;
  back: string;
  h1: string;
  summary: {lead: string; text: string};
  blocks: Block[];
  pricingLink: {before: string; label: string; after: string};
  trial: {h2: string; text: string; button: string};
  faqTitle: string;
  faq: {q: string; a: string}[];
};

const ES: AgencyDoc = {
  path: "/alternativa-agencia",
  title: "Alternativa a una agencia de prospección B2B | RevCognition",
  description:
    "Cuánto cuesta una agencia de prospección en España (5 tarifas leídas el 21/12/2026), cuánto cuesta RevCognition y cuándo te conviene más la agencia.",
  back: "Inicio",
  h1: "Una alternativa a la agencia de prospección, para despachos que viven de la recomendación",
  summary: {
    lead: "En breve.",
    text: "Una agencia de prospección busca empresas, les escribe y te pasa a quien responde. Tres agencias españolas que trabajan por correo publican cuotas desde 1.500 a 2.000 € al mes (consultadas el 21/12/2026). RevCognition hace la parte del correo con IA: lee tu web, encuentra empresas fuera de España que encajan contigo y escribe un mensaje distinto para cada una. Por defecto, lo apruebas tú antes de que salga. Pagas por persona contactada, sin suscripción.",
  },
  blocks: [
    {t: "h2", text: "¿Cuánto cuesta una agencia de prospección en España?"},
    {t: "p", text: "Estas cinco publican un precio de partida en su web."},
    {
      t: "table",
      head: ["", "Precio de partida", "Cómo trabaja", "Compromiso que indica"],
      rows: [
        ["Agencia 1", "1.500 € al mes", "Campañas a cargo de su equipo, con datos, dominios e informe semanal", "Sin permanencia"],
        ["Agencia 2", "1.800 € al mes, más un variable por cliente conseguido", "Correo, LinkedIn y teléfono", "Sin permanencia; recomienda tres meses"],
        ["Agencia 3", "2.000 € al mes, según alcance", "Correo en frío", "No lo indica junto al precio"],
        ["Agencia 4", "4.000 € + IVA, programa completo", "Correo en frío y LinkedIn. El sistema se queda en tu empresa", "Continuidad opcional de 1.000 € al mes"],
        ["Agencia 5", "2.200 € al mes, más la implementación", "Sobre todo teléfono, con un comercial asignado", "Piloto de tres meses; después, planes de seis"],
      ],
      note: "Comparación orientativa, elaborada con los precios publicados por cinco agencias españolas, consultados el 21/12/2026 en la web de cada una. Son precios de partida: el final depende del alcance. Solo indicamos el IVA cuando la agencia lo hace. La lista de agencias y las páginas consultadas están disponibles si las pides: support@revcognition.com.",
    },
    // LEGAL cambio 1: sin cifra del servicio de otro pais (moneda sin comprobar).
    {t: "p", text: "También hay servicios con cuotas menores que las de estas cinco agencias."},
    {t: "h2", text: "Cuánto cuesta RevCognition"},
    {t: "p", text: "1 crédito es 1 persona nueva que recibe tu primer correo. Los seguimientos, hasta completar 4 correos, no gastan más. Si el correo rebota, el crédito vuelve."},
    {
      t: "table",
      head: ["Personas nuevas al mes", "Coste en créditos (sin IVA, según el pack)"],
      rows: [
        ["100", "50 a 80 €"],
        ["200", "100 a 160 €"],
        ["500", "250 a 400 €"],
        ["1.100", "550 a 880 €"],
      ],
    },
    {t: "p", text: "La cifra baja de cada fila sale del pack de 1.600 créditos, que cuesta 800 €. La alta, del pack de 100, que cuesta 80 €. A eso se suma un dominio de envío dedicado a tu empresa: 20 € al año, sin IVA. Los créditos no caducan mientras uses la cuenta."},
    // LEGAL cambio 2: sin la cifra ni el calculo del cruce de volumen.
    {
      t: "p",
      lead: "1.100 personas al mes es el máximo aproximado de una cuenta.",
      text: "A ese ritmo tendrías que revisar unos 50 mensajes cada día laborable. Y un servicio con una cuota mensual baja puede costarte menos que nuestros créditos a partir de cierto volumen: pide su precio y compáralo con tu número de personas al mes. Donde más se nota la diferencia es entre 100 y 500 personas al mes.",
    },
    {t: "pricing"},
    {t: "h2", text: "Qué cambia, además del precio"},
    {
      t: "table",
      head: ["", "Agencia", "RevCognition"],
      rows: [
        ["Quién escribe", "Su equipo", "La IA, a partir de tu web. Tú corriges"],
        ["Qué ves antes de enviar", "Depende de la agencia. Una de las cinco dice que apruebas los mensajes", "Por defecto, todos los mensajes"],
        ["Canales", "Correo, LinkedIn o teléfono, según la agencia", "Solo correo"],
        ["Quién atiende a los interesados", "Algunas agendan la reunión por ti", "Tú. Te avisamos por correo y Telegram"],
        ["Cómo pagas", "Cuota mensual o programa cerrado", "Packs de créditos, cuando los necesitas"],
        ["Tu tiempo", "Menos: lo lleva su equipo", "Unos minutos al día para revisar"],
      ],
    },
    {t: "h2", text: "Cuándo te conviene más una agencia"},
    {
      t: "ul",
      items: [
        "Quieres que alguien llame por teléfono o escriba por LinkedIn.",
        "Prefieres que te pongan la reunión en la agenda.",
        "No vas a tener unos minutos al día para revisar mensajes.",
        "Necesitas escribir a más de 1.100 personas nuevas al mes.",
        "Quieres hablar con una persona que conozca tu mercado y te proponga la estrategia.",
        // LEGAL cambio 4, literal.
        "Quieres prospectar empresas en España. RevCognition está pensada para escribir a empresas de fuera de España: en España, el correo comercial exige por regla general el consentimiento previo del destinatario.",
      ],
      after: "RevCognition te conviene más si quieres leer lo que sale en tu nombre y prefieres empezar con poco gasto. No prometemos reuniones.",
    },
    {t: "trial"},
  ],
  pricingLink: {before: "Tienes el detalle en la página de ", label: "precios", after: "."},
  trial: {
    h2: "Pruébalo con tu propia web",
    text: "Pega la dirección de tu web y RevCognition escribirá 20 mensajes para personas reales de tu mercado, en 4 tandas de 5. Corriges una tanda y la siguiente recoge tus cambios. Durante la prueba no se envía nada y no te pedimos tarjeta.",
    button: "Ver mis 20 mensajes gratis",
  },
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      q: "¿Cuánto cuesta una agencia de prospección B2B en España?",
      a: "Las tres agencias de correo con cuota mensual que consultamos el 21/12/2026 parten de entre 1.500 y 2.000 € al mes. Otra cobra un programa desde 4.000 € + IVA, y una quinta, centrada en el teléfono, parte de 2.200 € al mes.",
    },
    {
      q: "¿RevCognition es más barato que una agencia?",
      a: "Frente a esas cinco, sí: 500 personas al mes cuestan como mucho 400 € en créditos, y 1.100, como mucho 880 €. También hay servicios con cuotas menores, que a partir de cierto volumen pueden costar menos que nuestros créditos. Y una agencia hace cosas que RevCognition no hace, como llamar o agendar por ti.",
    },
    {
      q: "¿Tengo que escribir yo los mensajes?",
      // LEGAL cambio 6 (recomendado), literal, al final de la respuesta.
      a: "No. Los escribe la IA a partir de tu web y, por defecto, tú los apruebas, los corriges o los rechazas. Cuando hayas aprobado a mano los primeros, puedes quitar la aprobación si quieres. Si ejerces una profesión regulada (abogacía, auditoría, asesoría fiscal…), comprueba también tus normas profesionales sobre publicidad y captación de clientes.",
    },
    {
      q: "¿Hay permanencia?",
      a: "No. Compras créditos cuando los necesitas. Lo único recurrente es el dominio de envío, 20 € al año.",
    },
  ],
};

const EN: AgencyDoc = {
  path: "/alternativa-agencia",
  title: "Alternative to a B2B prospecting agency | RevCognition",
  description:
    "What six UK agencies charge for cold email (prices read on 21 December 2026), what RevCognition costs, and when an agency is the better choice.",
  back: "Home",
  h1: "An alternative to a prospecting agency, for firms that live on referrals",
  summary: {
    lead: "In short.",
    text: "A prospecting agency finds companies, writes to them and passes you the people who reply. Six UK agencies publish a starting price for cold email, from about £200 to about £3,000 a month (read on 21 December 2026). Five of the six start at £1,500 or more. RevCognition does the email part with AI. It reads your website, finds companies that fit and writes a different message for each one. By default, you approve each message before it goes out. You pay per person contacted, with no subscription.",
  },
  blocks: [
    {t: "h2", text: "What does a prospecting agency cost in the UK?"},
    {
      t: "table",
      head: ["", "Starting price", "What the price covers", "Commitment stated"],
      rows: [
        ["Agency 1", "About £200 a month, plus £400 setup", "A guide price for 120 emails a day to 10,000 contacts. Quoted to your brief", "None stated for email"],
        ["Agency 2", "£1,500 a month", "Up to 3,000 sends a month and a list of 500 prospects a month", "Three months, then monthly"],
        ["Agency 3", "£1,500 a month, excluding VAT", "From 3,000 new contacts a month, with data, copy and reply handling. It also offers pay per lead, from £250", "Two months, then monthly"],
        ["Agency 4", "£1,800 a month plus VAT", "Email and LinkedIn, including booking meetings", "No minimum term"],
        ["Agency 5", "£2,500 a month, excluding VAT", "A managed email programme. Data, tools and domains are charged separately, at cost", "Three months"],
        ["Agency 6", "About £3,000 a month", "Managed email and LinkedIn", "No minimum contract"],
      ],
      note: "Indicative comparison based on prices published by six UK agencies, read on each agency's website on 21 December 2026. These are starting or guide prices, and the final price depends on scope. We mention VAT only where the agency does. The list of agencies and pages is available on request: support@revcognition.com.",
    },
    {t: "h2", text: "What RevCognition costs"},
    {t: "p", text: "One credit is one new person who receives your first email. Follow-ups, up to 4 emails in total, use no extra credit. If the email bounces, the credit comes back."},
    {
      t: "table",
      head: ["New people per month", "Cost in credits (excluding VAT, depending on the pack)", "Roughly, in pounds"],
      rows: [
        ["100", "€50 to €80", "£42 to £67"],
        ["200", "€100 to €160", "£84 to £134"],
        ["500", "€250 to €400", "£209 to £335"],
        ["1,100", "€550 to €880", "£460 to £736"],
      ],
      note: "We charge in euros. Pounds are a guide, at the European Central Bank reference rate of 18 December 2026 (€1 = £0.83648).",
    },
    {t: "p", text: "The lower figure comes from the 1,600-credit pack, which costs €800. The higher one comes from the 100-credit pack, which costs €80. A sending domain dedicated to your company adds €20 a year, excluding VAT. Credits don't expire while you use the account."},
    {
      t: "p",
      lead: "We aren't always the cheapest.",
      text: "Somewhere between 300 and 480 people a month, depending on your pack, our credits cost more than Agency 1's £200 guide price. If its 120 emails a day run on 22 working days, with four emails per person, that is about 660 people a month. Our credits for 660 people would cost about £276 to £442. Agency 3 works out at about 50p per contact if you need 3,000 a month, which is close to what we charge per person. One RevCognition account reaches about 1,100 new people a month at most, and at that pace you'd have about 50 messages to review every working day.",
    },
    {t: "pricing"},
    {t: "h2", text: "What changes, apart from the price"},
    {
      t: "table",
      head: ["", "Agency", "RevCognition"],
      rows: [
        ["Who writes", "Usually the agency's team", "AI, working from your website. You correct it"],
        ["What you see before it goes out", "Depends on the agency", "By default, every message"],
        ["Channels", "Email, sometimes with LinkedIn", "Email only"],
        ["Who deals with interested people", "Some agencies book the meeting for you", "You do. We tell you by email and Telegram"],
        ["How you pay", "Usually a monthly fee, sometimes per lead", "Credit packs, when you need them"],
        ["Your time", "Less, because their team runs it", "A few minutes a day to review"],
      ],
    },
    {t: "h2", text: "When an agency is the better choice"},
    {
      t: "ul",
      items: [
        "You want LinkedIn messages as well as email.",
        "You'd like someone to book the meetings for you.",
        "You won't have a few minutes a day to review messages.",
        "You need to reach more than 1,100 new people a month.",
        "You want a person to talk through your market and plan the campaign with you.",
      ],
      after: "RevCognition suits you better if you want to read what goes out in your name and start with a small spend. We don't promise meetings.",
    },
    // LEGAL cambio 2 (recomendado), literal, tras la lista.
    {t: "p", text: "A note on UK rules: without prior consent, cold email is for people at companies and public bodies. To write to sole traders and unincorporated partnerships you need their consent."},
    {t: "trial"},
  ],
  pricingLink: {before: "See the full ", label: "pricing", after: "."},
  trial: {
    h2: "Try it with your own website",
    text: "Paste your website address and RevCognition will write 20 messages to real people in your market, in 4 batches of 5. You correct one batch and the next picks up your changes. Nothing is sent during the trial, and we don't ask for a card.",
    button: "See my 20 free messages",
  },
  faqTitle: "Frequently asked questions",
  faq: [
    {
      q: "How much does a B2B prospecting agency cost in the UK?",
      a: "The six agencies we checked on 21 December 2026 publish starting prices for cold email from about £200 to about £3,000 a month. Five of them start at £1,500 or more.",
    },
    {
      q: "Is RevCognition cheaper than an agency?",
      a: "At 200 people a month, yes, compared with all six: at most €160 in credits, about £134. At 500 people a month it costs €250 to €400, about £209 to £335. That is less than five of the six, but more than the cheapest. An agency may also do things RevCognition doesn't, such as writing on LinkedIn or booking meetings.",
    },
    {
      q: "Do I have to write the messages?",
      // LEGAL cambio 3 (recomendado), literal, al final de la respuesta.
      a: "No. AI writes them from your website. By default, you approve, correct or reject each one. Once you've approved the first ones by hand, you can turn approval off if you like. If you are in a regulated profession (solicitors, accountants…), check your own professional rules on advertising and approaching clients as well.",
    },
    {
      q: "Is there a minimum term?",
      a: "No. You buy credits when you need them. The only recurring cost is the sending domain, at €20 a year.",
    },
  ],
};

export const AGENCY_DOCS: Record<string, AgencyDoc> = {es: ES, en: EN};
