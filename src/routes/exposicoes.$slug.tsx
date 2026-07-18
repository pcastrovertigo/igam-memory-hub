import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { exhibitions } from "@/lib/site-data";

export const Route = createFileRoute("/exposicoes/$slug")({
  head: ({ params }) => {
    const e = exhibitions.find((x) => x.slug === params.slug);
    const title = e ? `${e.title} · Exposição IGAM-MG` : "Exposição · IGAM-MG";
    const desc = e?.desc ?? "Exposição virtual do Centro de Memória IGAM-MG.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: `/exposicoes/${params.slug}` },
        ...(e?.cover ? [{ property: "og:image", content: e.cover }] : []),
      ],
      links: [{ rel: "canonical", href: `/exposicoes/${params.slug}` }],
    };
  },
  loader: ({ params }) => {
    const exhibition = exhibitions.find((x) => x.slug === params.slug);
    if (!exhibition) throw notFound();
    return { exhibition };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">404</p>
        <h1 className="text-4xl md:text-5xl font-display italic mb-6">Exposição não encontrada</h1>
        <Link to="/exposicoes" className="underline text-primary">Voltar para as exposições</Link>
      </main>
      <SiteFooter />
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-display italic mb-4">Não foi possível carregar a exposição</h1>
        <p className="text-muted-foreground mb-6">{error.message}</p>
        <button onClick={reset} className="underline text-primary">Tentar novamente</button>
      </main>
      <SiteFooter />
    </div>
  ),
  component: ExhibitionDetail,
});

const flipbooks: Record<string, { url: string; title: string; credit?: string }> = {
  "agua-e-genero": {
    url: "https://online.fliphtml5.com/eqwbx/Livro---Mulheres-pela-Agua-WEB/index.html",
    title: "Mulheres pela Água",
    credit: "Publicação digital · FlipHTML5",
  },
};

function ExhibitionDetail() {
  const { exhibition } = Route.useLoaderData();
  const flipbook = flipbooks[exhibition.slug];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <nav className="mb-10">
          <Link
            to="/exposicoes"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
          >
            ← Exposições
          </Link>
        </nav>

        <header className="grid md:grid-cols-2 gap-10 md:gap-16 items-start mb-20 animate-fade-up">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-accent">
            <img
              src={exhibition.cover}
              alt={exhibition.title}
              width={800}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">
              {exhibition.period}
            </p>
            <h1 className="text-5xl md:text-6xl font-display italic leading-[0.95] mb-6">
              {exhibition.title}
            </h1>
            <p className="text-xl text-foreground/80 mb-6">{exhibition.subtitle}</p>
            <p className="text-base text-muted-foreground leading-relaxed">{exhibition.desc}</p>
          </div>
        </header>

        {flipbook && (
          <section className="mb-20">
            <div className="mb-6 flex items-end justify-between gap-6 flex-wrap">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-2">
                  Documento da exposição
                </p>
                <h2 className="text-3xl md:text-4xl font-display italic">{flipbook.title}</h2>
                {flipbook.credit && (
                  <p className="text-sm text-muted-foreground mt-2">{flipbook.credit}</p>
                )}
              </div>
              <a
                href={flipbook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary hover:underline"
              >
                Abrir em nova aba ↗
              </a>
            </div>
            <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-black shadow-xl">
              <div className="relative w-full" style={{ paddingBottom: "62%" }}>
                <iframe
                  src={flipbook.url}
                  title={flipbook.title}
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  allow="fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
