import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { PageHeader, FaqAccordion } from "@/components/site";
import { FAQ } from "@/data/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Al Rushd International Company" },
      {
        name: "description",
        content:
          "Answers to common questions about heavy equipment rental, operators, delivery, terms and availability from Al Rushd International Company.",
      },
      { property: "og:title", content: "Frequently Asked Questions — Al Rushd International Company" },
      { property: "og:description", content: "Common questions about renting heavy equipment in Saudi Arabia." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q.en,
            acceptedAnswer: { "@type": "Answer", text: f.a.en },
          })),
        }),
      },
    ],
  }),
  component: Faq,
});

function Faq() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader eyebrow={t("nav.faq")} title={t("faq.title")} subtitle={t("faq.subtitle")} />
      <section className="container-x py-16 lg:py-24">
        <FaqAccordion items={FAQ} />

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-secondary p-8 text-center">
          <h2 className="font-display text-xl font-bold">{t("faq.cta")}</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-md bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-[var(--shadow-amber)] transition-transform hover:-translate-y-0.5"
            >
              {t("nav.getQuote")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
