import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { directors, exhibitions, timeline, oralHistory, expoRios } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro de Memória IGAM-MG · 30 Anos" },
      { name: "description", content: "Hotsite comemorativo dos 30 anos do IGAM: exposições virtuais, acervo digital, galeria de diretores, linha do tempo e história oral." },
      { property: "og:title", content: "Centro de Memória IGAM-MG · 30 Anos" },
      { property: "og:description", content: "Três décadas de gestão das águas de Minas Gerais em um arquivo vivo." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <SiteNav />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <header className="mb-16 animate-fade-up">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-6">
            <h1 className="text-6xl md:text-8xl font-display italic text-balance leading-[0.95]">
              30 Anos <span className="text-primary">IGAM</span>
            </h1>
            <p className="max-w-xs text-muted-foreground leading-relaxed">
              Três décadas preservando a fluidez e o futuro das águas de Minas Gerais. Um arquivo
              vivo em constante movimento.
            </p>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[640px] mb-24">
          {/* Featured exhibition */}
          <Link
            to="/exposicoes"
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl bg-slate-200 animate-fade-up min-h-[320px]"
          >
            <img
              src={expoRios}
              alt="Exposição em destaque: Rios de Minas"
              width={1024}
              height={1280}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white w-full">
              <p className="font-mono text-[10px] uppercase tracking-widest mb-2 opacity-80">
                Destaque Virtual
              </p>
              <h3 className="text-3xl md:text-4xl font-display italic max-w-md">
                Rios de Minas
              </h3>
            </div>
          </Link>

          {/* Archive search */}
          <div className="md:col-span-2 bg-card ring-1 ring-black/5 rounded-2xl p-8 flex flex-col justify-between animate-fade-up [animation-delay:100ms]">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Busca no Acervo</h3>
              <form action="/acervo" method="get">
                <input
                  type="text"
                  name="q"
                  placeholder="Pesquisar documentos, fotos, mapas, vídeos..."
                  className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </form>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Década de 90", "Mapas Hídricos", "Decretos", "Bacias", "Outorga"].map((t) => (
                <Link
                  key={t}
                  to="/acervo"
                  className="px-3 py-1.5 bg-accent rounded-full text-[10px] font-medium text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>

          {/* Oral history shortcut */}
          <Link
            to="/historia-oral"
            className="md:col-span-1 bg-primary text-primary-foreground rounded-2xl p-6 flex flex-col justify-between animate-fade-up [animation-delay:200ms] group"
          >
            <div className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center group-hover:bg-primary-foreground/10 transition-colors">
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-current border-b-[5px] border-b-transparent ml-1" />
            </div>
            <div>
              <p className="text-xs opacity-70 mb-1 uppercase tracking-widest">História Oral</p>
              <p className="font-medium leading-tight">Relato: A criação do Instituto em 1997</p>
            </div>
          </Link>

          {/* Timeline shortcut */}
          <Link
            to="/linha-do-tempo"
            className="md:col-span-1 bg-ink text-ink-foreground rounded-2xl p-6 flex flex-col justify-between animate-fade-up [animation-delay:300ms] group"
          >
            <span className="text-3xl font-display italic">1997 — 2026</span>
            <span className="text-xs flex items-center gap-2 italic">
              Linhas do Tempo
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </Link>
        </div>

        {/* Exhibitions strip */}
        <section className="mb-24">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-display italic">Exposições Virtuais</h2>
            <Link to="/exposicoes" className="text-xs uppercase tracking-widest border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors">
              Ver todas
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {exhibitions.map((e) => (
              <article key={e.slug} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-accent mb-4">
                  <img
                    src={e.cover}
                    alt={e.title}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                  {e.period}
                </p>
                <h3 className="text-xl font-display italic">{e.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{e.subtitle}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Directors */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-display italic">Galeria de Diretores</h2>
            <div className="h-px flex-1 mx-8 bg-border" />
            <Link to="/diretores" className="text-xs uppercase tracking-widest border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors">
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {directors.filter((d) => d.photo).slice(0, 4).map((d, i) => (
              <div key={`${d.name}-${i}`} className="space-y-3 group">
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-accent group-hover:ring-2 ring-primary transition-all">
                  <img
                    src={d.photo as string}
                    alt={d.name}
                    loading="lazy"
                    width={512}
                    height={640}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div>
                  <p className="font-medium">{d.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                    {d.term}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline preview */}
        <section className="mb-24 bg-ink text-ink-foreground rounded-2xl p-10 md:p-14">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-3xl md:text-4xl font-display italic">Linhas do Tempo</h2>
            <Link to="/linha-do-tempo" className="text-xs uppercase tracking-widest text-primary border-b border-primary/40 pb-0.5">
              Cronologias completas
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {timeline.slice(0, 4).map((t) => (
              <div key={t.year} className="border-t border-ink-foreground/20 pt-4">
                <span className="block text-4xl font-display italic text-primary mb-3">{t.year}</span>
                <h4 className="font-medium mb-2">{t.title}</h4>
                <p className="text-xs leading-relaxed text-ink-foreground/60">{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Oral history teaser */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-4xl font-display mb-6 leading-tight text-balance">
                História Oral: <br />
                <span className="italic text-primary">Vozes do Instituto</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md">
                Depoimentos em áudio e vídeo daqueles que construíram a trajetória do IGAM ao longo
                destas três décadas.
              </p>
              <Link
                to="/historia-oral"
                className="inline-flex items-center gap-3 group"
              >
                <div className="size-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <svg className="size-4 fill-current" viewBox="0 0 16 16">
                    <path d="M3 2l10 6-10 6z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider">Ouvir agora</p>
                  <p className="text-xs text-muted-foreground">Acervo completo (124 depoimentos)</p>
                </div>
              </Link>
            </div>
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-4">
              {oralHistory.slice(0, 2).map((o, i) => (
                <blockquote
                  key={o.name}
                  className={`p-6 bg-accent rounded-2xl border border-border ${i === 1 ? "md:mt-8" : ""}`}
                >
                  <p className="text-sm italic mb-6 leading-relaxed">"{o.quote}"</p>
                  <footer className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-muted/30" />
                    <div>
                      <p className="text-xs font-semibold">{o.name}</p>
                      <p className="text-[10px] text-muted-foreground">{o.role}</p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
