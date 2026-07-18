import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/linha-do-tempo/")({
  head: () => ({
    meta: [
      { title: "Linhas do Tempo · Centro de Memória IGAM-MG" },
      { name: "description", content: "Duas linhas do tempo do IGAM-MG: história administrativa e evolução da marca institucional." },
      { property: "og:title", content: "Linhas do Tempo · IGAM-MG" },
      { property: "og:description", content: "História administrativa e evolução da marca do IGAM-MG." },
      { property: "og:url", content: "/linha-do-tempo" },
    ],
    links: [{ rel: "canonical", href: "/linha-do-tempo" }],
  }),
  component: TimelinesHub,
});

const tracks = [
  {
    to: "/linha-do-tempo/administrativa" as const,
    eyebrow: "1997 — 2026",
    title: "História Administrativa",
    desc: "Marcos institucionais, técnicos e regulatórios que moldaram a gestão das águas mineiras ao longo de três décadas.",
  },
  {
    to: "/linha-do-tempo/logomarca" as const,
    eyebrow: "Identidade Visual",
    title: "Evolução da Marca IGAM",
    desc: "A trajetória da logomarca do Instituto: cada versão reflete um momento da política hídrica de Minas Gerais.",
  },
];

function TimelinesHub() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Cronologias</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">Linhas do Tempo</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dois percursos cronológicos paralelos: a história administrativa do Instituto e a
            evolução da sua identidade visual.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {tracks.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group block rounded-2xl bg-card ring-1 ring-black/5 p-10 hover:ring-primary transition-all"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                {t.eyebrow}
              </p>
              <h2 className="text-3xl md:text-4xl font-display italic mb-4 group-hover:text-primary transition-colors">
                {t.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-md">{t.desc}</p>
              <span className="text-xs uppercase tracking-widest border-b border-foreground pb-0.5 group-hover:text-primary group-hover:border-primary transition-colors">
                Explorar →
              </span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
