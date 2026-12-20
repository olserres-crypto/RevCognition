import type {ReactNode} from "react";
import {notFound} from "next/navigation";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import {buildAlternates, buildSocial} from "@/i18n/metadata";
import {localesFor} from "@/i18n/routing";
import {PAGE_DATES} from "@/lib/page-dates";
import {RGPD_FR} from "@/lib/rgpd-fr";
import {Nav} from "@/components/sections/Nav";
import {Footer} from "@/components/sections/Footer";
import {FaqPageJsonLd} from "@/components/JsonLd";
import {PageDateJsonLd} from "@/components/UpdatedOn";
import {CONTACT_EMAIL, TERMS_URL} from "@/components/sections/LegalDoc";

// B-2970: pagina SOLO en frances. El texto es LITERAL de LEGAL (BZ-105, apartado 4 de
// `2026-12-19_revision-LEGAL_pagina_RGPD_Francia.md`), aprobado en BZ-106, con la version corta de la
// linea «vérifier que l'information…» (BZ-109, BZ-110 §2). NO se cambia ni una frase sin pasar por
// LEGAL (BZ-106, punto 5). La URL publica sale de RGPD_FR_PATH (src/i18n/routing.ts).
export const runtime = "edge";

const PATH = "/rgpd-francia";
const DESCRIPTION =
  "Prospecter des professionnels par e-mail en France sans consentement préalable : les 3 conditions de la CNIL, ce que le RGPD exige et ce que fait RevCognition.";
// Dia en que LEGAL comprobo las fuentes (BZ-106, punto 1). No es la fecha de publicacion.
const SOURCES_READ = "2026-12-19";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (!localesFor(PATH).includes(locale)) notFound();
  return {
    title: RGPD_FR.title,
    description: DESCRIPTION,
    alternates: buildAlternates(locale, PATH),
    ...buildSocial(locale, PATH, RGPD_FR.title, DESCRIPTION),
  };
}

const frDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", {day: "numeric", month: "long", year: "numeric", timeZone: "UTC"}).format(new Date(iso));

const linkClass =
  "underline underline-offset-4 decoration-[var(--color-slate-light)] hover:text-[var(--color-ink)] transition-colors";

const B = ({children}: {children: ReactNode}) => (
  <strong className="font-semibold text-[var(--color-ink)]">{children}</strong>
);
const H2 = ({children}: {children: ReactNode}) => (
  <h2 className="text-xl text-[var(--color-ink)] mb-3">{children}</h2>
);
const Ul = ({children}: {children: ReactNode}) => <ul className="space-y-2 list-disc pl-5">{children}</ul>;
const Mail = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
    {CONTACT_EMAIL}
  </a>
);
const Privacy = () => (
  <Link href="/privacy" className={linkClass}>
    politique de confidentialité
  </Link>
);
const Terms = () => (
  <a href={`${TERMS_URL}?lang=fr`} className={linkClass}>
    conditions générales
  </a>
);

/** Llamada a las fuentes: «[Sources 1, 2]», cada numero enlaza a su fila de la lista. */
function S({n}: {n: number[]}) {
  return (
    <span className="text-sm whitespace-nowrap">
      [{n.length > 1 ? "Sources" : "Source"}{" "}
      {n.map((x, i) => (
        <span key={x}>
          {i > 0 && ", "}
          <a href={`#source-${x}`} className={linkClass}>
            {x}
          </a>
        </span>
      ))}
      ]
    </span>
  );
}

// Las mismas cadenas van a la pagina y al FAQPage (JSON-LD): BZ-106, punto 5.
const FAQ: {q: string; a: string; s: number[]}[] = [
  {
    q: "Ai-je besoin du consentement d'un associé de cabinet pour lui écrire ?",
    a: "Pas nécessairement : selon la CNIL, la prospection de professionnels peut reposer sur l'intérêt légitime si votre message concerne son activité professionnelle, s'il est informé de l'origine de ses données et s'il peut s'opposer simplement à chaque envoi. L'intérêt légitime suppose une mise en balance documentée. Si vous exercez vous-même une profession réglementée (avocat, expert-comptable…), vos règles professionnelles en matière de sollicitation s'appliquent en plus.",
    s: [1, 2, 4],
  },
  {
    q: "Et si l'adresse est nominative (prenom.nom@cabinet.fr) ?",
    a: "Les principes ci-dessus s'appliquent : seules les adresses génériques de la personne morale en sont exclues.",
    s: [1],
  },
  {
    q: "Que se passe-t-il quand quelqu'un se désinscrit ?",
    a: "Il ne reçoit plus d'e-mails de votre entreprise, pour aucune de vos campagnes. La page de désinscription lui propose aussi un lien pour ne plus recevoir d'e-mails d'aucune entreprise via RevCognition.",
    s: [7, 8],
  },
  {
    q: "Puis-je prospecter des particuliers avec RevCognition ?",
    a: "Non. Le service est réservé aux entreprises et aux professionnels, et nos conditions générales interdisent d'écrire à des consommateurs ou à des personnes physiques en dehors de leur contexte professionnel.",
    s: [8],
  },
];

const Cnil = ({href, children}: {href: string; children: ReactNode}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
  </a>
);

// BZ-106, punto 2: si los numeros se publican, la lista tambien. Numeracion de LEGAL (la 3 no se llama
// en el texto y no se pudo abrir en Légifrance: se dice de donde sale, sin enlace).
const SOURCES: ReactNode[] = [
  <Cnil key="1" href="https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique-sms-mms-et-automate-dappel">
    CNIL, « La prospection commerciale par courrier électronique »
  </Cnil>,
  <Cnil key="2" href="https://www.cnil.fr/fr/communication-electronique-quelles-regles">
    CNIL, « Communications par voie électronique aux prospects et clients : quelles règles respecter ? »
  </Cnil>,
  "Article L34-5 du code des postes et des communications électroniques, cité par les sources 1 et 2",
  <Cnil key="4" href="https://cnil.fr/fr/les-bases-legales/interet-legitime">
    CNIL, « L&apos;intérêt légitime : comment fonder un traitement sur cette base légale ? »
  </Cnil>,
  <Cnil key="5" href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3">
    RGPD, chapitre III (articles 14 et 21), sur le site de la CNIL
  </Cnil>,
  <span key="6">
    RevCognition, <Privacy /> et <Link href="/" className={linkClass}>page d&apos;accueil</Link>
  </span>,
  "RevCognition, page de désinscription, accessible depuis le lien présent dans chaque e-mail",
  <span key="8">
    RevCognition, <Terms />
  </span>,
];

export default async function RgpdFrancePage({params}: Props) {
  const {locale} = await params;
  if (!localesFor(PATH).includes(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("cookies"); // solo `backLink`, texto ya publicado
  return (
    <>
      <FaqPageJsonLd url={buildAlternates(locale, PATH).canonical} items={FAQ} />
      <Nav />
      <main id="main" className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-24 sm:pt-24">
        <Link
          href="/"
          className="text-sm text-[var(--color-slate)] hover:text-[var(--color-ink)] transition-colors mb-8 inline-block px-1 py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-warm)] focus-visible:ring-offset-2"
        >
          {t("backLink")}
        </Link>

        <article className="max-w-2xl text-[var(--color-slate)] leading-relaxed">
          <h1 className="text-3xl sm:text-4xl text-[var(--color-ink)] mb-8">
            Prospecter des professionnels par e-mail en France : ce que disent la CNIL et le RGPD
          </h1>

          <div className="space-y-4 rounded-xl bg-[var(--color-surface)] p-5 sm:p-6 mb-4">
            <p>
              <B>En bref.</B> En France, selon la CNIL, le consentement préalable n&apos;est pas systématiquement requis
              pour écrire par e-mail à un professionnel. La prospection peut reposer sur l&apos;intérêt légitime si trois
              conditions sont réunies :
            </p>
            <Ul>
              <li>le message est en rapport avec son activité professionnelle ;</li>
              <li>il est informé de l&apos;origine de ses données et de la finalité du message ;</li>
              <li>il peut s&apos;opposer simplement, dans chaque message.</li>
            </Ul>
            <p>
              Vis-à-vis des particuliers, la règle est inverse : il faut en principe leur consentement préalable.{" "}
              <S n={[1, 2]} />
            </p>
          </div>
          <p className="text-sm italic mb-12">
            Cette page résume des textes publics consultés le {frDate(SOURCES_READ)}. Elle ne remplace pas l&apos;avis
            d&apos;un juriste.
          </p>

          <div className="space-y-10">
            <section>
              <H2>Professionnels et particuliers : deux régimes différents</H2>
              <Ul>
                <li>
                  <B>Particuliers (B2C).</B> La prospection par e-mail exige en principe le consentement préalable de la
                  personne (article L34-5 du code des postes et des communications électroniques). Il y a une exception :
                  vos clients, pour des produits ou services similaires fournis par la même entreprise. <S n={[1, 2]} />
                </li>
                <li>
                  <B>Professionnels (B2B).</B> La CNIL indique que la prospection de professionnels peut reposer sur
                  l&apos;<B>intérêt légitime</B> de l&apos;organisme, lorsque l&apos;objet du message est en rapport avec
                  la profession de la personne contactée. La CNIL donne cet exemple : un logiciel présenté au directeur
                  informatique d&apos;une entreprise. <S n={[1]} />
                </li>
                <li>
                  <B>Adresses génériques</B> (contact@, info@…). Elles désignent une personne morale, et la CNIL précise
                  qu&apos;elles ne sont pas soumises à ces principes. <S n={[1]} />
                </li>
              </Ul>
            </section>

            <section>
              <H2>Les trois conditions de la CNIL pour la prospection B2B</H2>
              <ol className="space-y-2 list-decimal pl-5">
                <li>
                  <B>Un lien avec l&apos;activité professionnelle</B> de la personne contactée. <S n={[2]} />
                </li>
                <li>
                  <B>L&apos;information</B> : la personne est informée de l&apos;origine de ses données et de la finalité
                  du message. <S n={[2]} /> Si les données viennent d&apos;un tiers, il faut s&apos;assurer qu&apos;elle a
                  été informée de la possible prospection et qu&apos;elle peut s&apos;y opposer. <S n={[1]} />
                </li>
                <li>
                  <B>L&apos;opposition</B> : elle peut refuser simplement de nouveaux messages <S n={[2]} />, à tout
                  moment, notamment à chaque envoi <S n={[1]} />. La CNIL recommande aussi de tenir une liste
                  d&apos;opposition. <S n={[2]} />
                </li>
              </ol>
              <p className="mt-4">
                <B>Dans tous les cas</B>, chaque message doit permettre au destinataire de savoir quelle organisation lui
                écrit et de refuser simplement d&apos;en recevoir d&apos;autres. <S n={[1]} />
              </p>
            </section>

            <section>
              <H2>Ce que le RGPD ajoute</H2>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <B>L&apos;intérêt légitime se démontre.</B> La CNIL demande une mise en balance, traitement par
                  traitement :
                  <ul className="my-2 space-y-1 list-[circle] pl-5">
                    <li>l&apos;intérêt est-il légitime, et le traitement nécessaire ?</li>
                    <li>quel impact pour les personnes, et que peuvent-elles raisonnablement attendre ?</li>
                    <li>quelles garanties ajouter si l&apos;équilibre penche contre elles ?</li>
                  </ul>
                  <S n={[4]} />
                </li>
                <li>
                  <B>Informer quand les données ne viennent pas de la personne</B> (article 14). Il faut indiquer :
                  <ul className="my-2 space-y-1 list-[circle] pl-5">
                    <li>l&apos;identité et les coordonnées de l&apos;expéditeur ;</li>
                    <li>les finalités et la base juridique ;</li>
                    <li>
                      la <B>source des données</B>.
                    </li>
                  </ul>
                  Cette information doit parvenir à la personne dans un délai d&apos;un mois au plus après
                  l&apos;obtention des données et, si vous lui écrivez, au plus tard lors du premier contact.{" "}
                  <S n={[5]} />
                </li>
                <li>
                  <B>Le droit d&apos;opposition</B> (article 21). On peut s&apos;opposer à tout moment à la prospection, et
                  les données ne sont alors plus traitées à cette fin. Ce droit doit être présenté explicitement, au plus
                  tard lors de la première communication, clairement et séparément de toute autre information.{" "}
                  <S n={[5]} />
                </li>
              </ul>
            </section>

            <section>
              <H2>Qui est responsable de quoi</H2>
              <Ul>
                <li>
                  <B>Vous êtes l&apos;annonceur et l&apos;expéditeur.</B> Vous êtes responsable du traitement pour votre
                  prospection : vous décidez qui vous contactez, avec quel message et ce que vous faites des réponses.
                </li>
                <li>
                  <B>RevCognition est responsable du traitement de sa base de contacts professionnels</B>, constituée à
                  partir de fournisseurs spécialisés et de sources publiques. C&apos;est elle qui répond de l&apos;origine
                  de ces données.
                </li>
                <li>
                  <B>RevCognition est votre sous-traitant</B> pour les données de vos campagnes : les messages, les
                  réponses et, le cas échéant, les listes que vous importez. Ce rôle est encadré par l&apos;accord de
                  traitement des données annexé à nos <Terms />.
                </li>
              </Ul>
              <p className="mt-3">
                <S n={[8]} />
              </p>
            </section>

            <section>
              <H2>Ce que fait RevCognition, et ce qui reste votre responsabilité</H2>
              <p className="mb-3">
                <B>La plateforme :</B>
              </p>
              <Ul>
                <li>
                  <B>Est réservée à la prospection entre professionnels.</B> Nos <Terms /> interdisent d&apos;écrire à des
                  particuliers. La base juridique que RevCognition retient pour sa base de contacts est l&apos;intérêt
                  légitime ; elle est indiquée dans notre <Privacy />. <S n={[6, 8]} />
                </li>
                <li>
                  <B>Met un lien de désinscription dans chaque e-mail</B> et applique immédiatement les désinscriptions.
                  Elle tient une liste d&apos;opposition pour chaque entreprise expéditrice et une liste d&apos;exclusion
                  globale. <S n={[6, 8]} />
                </li>
                <li>
                  <B>Explique l&apos;origine des données sur la page de désinscription</B>, accessible depuis chaque
                  e-mail : « Vos coordonnées professionnelles proviennent de fournisseurs de données B2B et de sources
                  publiques, comme le site de votre entreprise ou des profils professionnels publics. » RevCognition
                  communique la source précise à toute personne qui la demande à <Mail />. <S n={[7, 8]} />
                </li>
                <li>
                  <B>Héberge la plateforme et sa base de données dans l&apos;Union européenne</B>, sur un serveur Hetzner à
                  Nuremberg (Allemagne). Certains prestataires traitent des données aux États-Unis, notamment les modèles
                  d&apos;IA qui rédigent les messages. Ils sont listés par catégories dans notre <Privacy />, avec les
                  garanties applicables aux transferts. <S n={[6]} />
                </li>
                <li>
                  <B>Vous montre chaque message avant l&apos;envoi.</B> Vous le relisez et le validez. Une fois les
                  premiers validés à la main, vous pouvez supprimer la validation si vous le souhaitez. <S n={[6]} />
                </li>
                <li>
                  <B>Envoie depuis un domaine dédié</B> : votre domaine principal n&apos;est jamais touché. <S n={[6]} />
                </li>
              </Ul>
              <p className="mt-6 mb-3">
                <B>Vous restez responsable :</B>
              </p>
              <Ul>
                <li>de choisir des cibles dont l&apos;activité a un rapport avec votre offre ;</li>
                <li>de vous identifier clairement dans chaque message ;</li>
                <li>de documenter votre intérêt légitime ;</li>
                {/* Version corta (BZ-109 §2). La larga, «sur demande, nous pouvons ajouter…», solo cuando la
                    prueba de envio de 4 pasos salga bien (BZ-110 §2). */}
                <li>
                  de vérifier que l&apos;information donnée à vos destinataires vous suffit dans votre situation ;
                </li>
                <li>
                  de transmettre sans délai à <Mail /> les demandes que vous recevez directement, et de répondre à celles
                  qui concernent votre propre prospection.
                </li>
              </Ul>
            </section>

            <section>
              <H2>Questions fréquentes</H2>
              <div className="space-y-5">
                {FAQ.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-semibold text-[var(--color-ink)] mb-1">{f.q}</h3>
                    <p>
                      {f.a} <S n={f.s} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <H2>Sources</H2>
              <ol className="space-y-2 list-decimal pl-5 text-sm">
                {SOURCES.map((s, i) => (
                  <li key={i} id={`source-${i + 1}`} className="scroll-mt-24">
                    {s}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <p className="text-sm italic mt-10">Dernière mise à jour : {frDate(PAGE_DATES[PATH])}</p>
        </article>
      </main>
      <Footer />
      <PageDateJsonLd locale={locale} path={PATH} />
    </>
  );
}
