import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { timeline } from "@/lib/site-data";

export const Route = createFileRoute("/linha-do-tempo/administrativa")({
  head: () => ({
    meta: [
      { title: "História Administrativa · Linhas do Tempo · IGAM-MG" },
      { name: "description", content: "Cronologia dos principais marcos institucionais do IGAM-MG, de 1997 a 2026." },
      { property: "og:title", content: "História Administrativa · IGAM-MG" },
      { property: "og:description", content: "Cronologia institucional do IGAM-MG: 1997 — 2026." },
      { property: "og:url", content: "/linha-do-tempo/administrativa" },
    ],
    links: [{ rel: "canonical", href: "/linha-do-tempo/administrativa" }],
  }),
  component: AdminTimelinePage,
});

function AdminTimelinePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">1997 — 2026 · Linha 01</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">História Administrativa</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Três décadas de marcos institucionais, técnicos e regulatórios que moldaram a gestão das
            águas mineiras.
          </p>
        </header>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" aria-hidden />
          <ol className="space-y-12">
            {timeline.map((t, i) => (
              <li
                key={t.year}
                className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div
                  className="absolute left-2 md:left-1/2 top-3 w-4 h-4 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background"
                  aria-hidden
                />
                <div className={`md:text-right ${i % 2 === 1 ? "md:text-left" : ""} md:pr-12 ${i % 2 === 1 ? "md:pr-0 md:pl-12" : ""}`}>
                  <span className="block text-5xl md:text-6xl font-display italic text-primary leading-none">
                    {t.year}
                  </span>
                </div>
                <div className={`mt-3 md:mt-2 ${i % 2 === 1 ? "md:pr-12" : "md:pl-12"}`}>
                  <h3 className="text-xl font-medium mb-2">{t.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
