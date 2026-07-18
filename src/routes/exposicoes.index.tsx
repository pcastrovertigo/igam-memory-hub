import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { exhibitions } from "@/lib/site-data";

export const Route = createFileRoute("/exposicoes/")({
  head: () => ({
    meta: [
      { title: "Exposições Virtuais · Centro de Memória IGAM-MG" },
      { name: "description", content: "Curadorias temáticas sobre a trajetória do IGAM e a gestão das águas de Minas Gerais." },
      { property: "og:title", content: "Exposições Virtuais · IGAM-MG" },
      { property: "og:description", content: "Curadorias temáticas sobre a trajetória do IGAM." },
      { property: "og:url", content: "/exposicoes" },
    ],
    links: [{ rel: "canonical", href: "/exposicoes" }],
  }),
  component: ExposicoesPage,
});

function ExposicoesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Curadorias</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">Exposições Virtuais</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Percursos visuais e documentais que narram a evolução técnica, política e cultural da
            gestão das águas mineiras ao longo de três décadas.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
          {exhibitions.map((e, i) => (
            <Link
              key={e.slug}
              to="/exposicoes/$slug"
              params={{ slug: e.slug }}
              className={`group cursor-pointer ${i % 2 === 1 ? "md:mt-16" : ""}`}
            >
              <article>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-accent mb-6">
                  <img
                    src={e.cover}
                    alt={e.title}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  {e.period}
                </p>
                <h2 className="text-3xl md:text-4xl font-display italic mb-2">{e.title}</h2>
                <p className="text-base text-foreground/70 mb-3">{e.subtitle}</p>
                <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{e.desc}</p>
              </article>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
