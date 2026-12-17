import { createFileRoute } from "@tanstack/react-router";

import { JsonLd } from "@/components/site/site";
import { RedakteurCard } from "@/components/redaktion/redakteur";
import { REDAKTEURE } from "@/lib/redaktion";
import { SITE, SITE_URL, abs, pageHead } from "@/lib/site";

export const Route = createFileRoute("/redaktion")({
  head: () =>
    pageHead({
      title: "Redaktion & Grundsätze",
      description:
        "Wer hinter Presseinfo steht: sechs Redakteurinnen und Redakteure für Politik, Wirtschaft, Chronik, Bauen, Energie, Gesundheit, Kultur und Lifestyle.",
      path: "/redaktion",
    }),
  component: RedaktionPage,
});

function RedaktionPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Redaktion von Presseinfo",
          itemListElement: REDAKTEURE.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Person",
              name: r.name,
              jobTitle: r.ressort,
              description: r.bio,
              image: abs(r.foto),
              url: `${SITE_URL}/redaktion#${r.slug}`,
              worksFor: { "@type": "NewsMediaOrganization", name: SITE.name, url: SITE_URL },
            },
          })),
        }}
      />
      <div className="max-w-3xl">
        <p className="font-pi-mono text-[11px] uppercase tracking-widest text-pi-red">Das Medium</p>
        <h1 className="mt-2 font-pi-serif text-4xl font-semibold tracking-tight md:text-5xl">
          Redaktion & Grundsätze
        </h1>
        <div className="pi-prose pi-plain mt-8">
          <p>
            Presseinfo ist ein Online-Medium der Digital Denker e.U. in Wien. Die Redaktion
            berichtet über Politik, Wirtschaft, Bauen &amp; Wohnen, Energie, Gesundheit und Kultur
            in Österreich und veröffentlicht Presseaussendungen von Unternehmen, Vereinen und
            Gemeinden.
          </p>
          <h2>Unsere Grundsätze</h2>
          <ul>
            <li>
              Nachrichten beruhen auf nachprüfbaren Quellen, die wir am Ende des Beitrags nennen.
            </li>
            <li>
              Redaktionelle Beiträge und Presseaussendungen werden klar getrennt und gekennzeichnet.
            </li>
            <li>
              KI-Werkzeuge unterstützen uns beim Schreiben; jeder Beitrag wird von der Redaktion
              geprüft.
            </li>
            <li>Fehler korrigieren wir rasch und transparent.</li>
          </ul>
          <h2>Kontakt</h2>
          <p>
            Hinweise, Korrekturen und Presseaussendungen an{" "}
            <a className="pi-link" href="mailto:redaktion@presseinfo.at">
              redaktion@presseinfo.at
            </a>
            .
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="border-t-2 border-pi-ink pt-4 font-pi-serif text-3xl font-semibold tracking-tight">
          Das Team
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-pi-muted">
          Sechs Redakteurinnen und Redakteure schreiben die Nachrichten und Ratgeber.
          Presseaussendungen bleiben als solche gekennzeichnet; für ihren Inhalt ist der Aussender
          verantwortlich.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REDAKTEURE.map((r) => (
            <RedakteurCard key={r.slug} editor={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
