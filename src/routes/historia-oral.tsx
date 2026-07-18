import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { oralHistory } from "@/lib/site-data";

export const Route = createFileRoute("/historia-oral")({
  head: () => ({
    meta: [
      { title: "História Oral · Centro de Memória IGAM-MG" },
      { name: "description", content: "Depoimentos em áudio e vídeo de servidores, pesquisadores e dirigentes que construíram o IGAM-MG." },
      { property: "og:title", content: "História Oral · IGAM-MG" },
      { property: "og:description", content: "Vozes que construíram a trajetória do IGAM-MG." },
      { property: "og:url", content: "/historia-oral" },
    ],
    links: [{ rel: "canonical", href: "/historia-oral" }],
  }),
  component: OralPage,
});

function OralPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Vozes do Instituto</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">História Oral</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Depoimentos em áudio e vídeo daqueles que construíram a trajetória do IGAM ao longo destas
            três décadas — um patrimônio imaterial preservado para as próximas gerações.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {oralHistory.map((o, i) => (
            <article
              key={o.name}
              className={`bg-card ring-1 ring-black/5 rounded-2xl p-8 flex flex-col gap-6 hover:ring-primary/40 transition-all ${i % 2 === 1 ? "md:mt-10" : ""}`}
            >
              <button
                aria-label={`Ouvir depoimento de ${o.name}`}
                className="size-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center self-start hover:scale-105 transition-transform"
              >
                <svg className="size-5 fill-current ml-0.5" viewBox="0 0 16 16">
                  <path d="M3 2l10 6-10 6z" />
                </svg>
              </button>
              <blockquote className="text-lg italic font-display leading-snug">
                "{o.quote}"
              </blockquote>
              <footer className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                <div>
                  <p className="text-sm font-semibold">{o.name}</p>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-0.5">{o.role}</p>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">12:34</span>
              </footer>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
