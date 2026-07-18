import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { logoTimeline, logoComemorativas, logoConceitos } from "@/lib/site-data";

export const Route = createFileRoute("/linha-do-tempo/logomarca")({
  head: () => ({
    meta: [
      { title: "Evolução da Marca · Linhas do Tempo · IGAM-MG" },
      { name: "description", content: "Conheça a evolução da identidade visual do Instituto Mineiro de Gestão das Águas — Igam: 1997, 2010, 2017 e logomarcas comemorativas." },
      { property: "og:title", content: "Evolução da Marca Igam" },
      { property: "og:description", content: "Três décadas de identidade visual do Instituto Mineiro de Gestão das Águas." },
      { property: "og:url", content: "/linha-do-tempo/logomarca" },
    ],
    links: [{ rel: "canonical", href: "/linha-do-tempo/logomarca" }],
  }),
  component: LogoTimelinePage,
});

function LogoTimelinePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero */}
        <header className="mb-20 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Identidade Visual · Linha 02</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-2">Evolução da marca</h1>
          <h2 className="text-4xl md:text-5xl font-display italic text-primary mb-6">Igam</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            As três décadas de gestão hídrica em Minas Gerais estão refletidas na evolução da
            identidade visual do Instituto Mineiro de Gestão das Águas (Igam). A identidade visual
            é o conjunto de elementos gráficos que representam a essência, os valores e os serviços
            ofertados pela Instituição — engloba logotipo, cores, tipografia e ícone. Conheça a
            evolução da marca Igam.
          </p>
        </header>

        {/* Timeline */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Linha do Tempo
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" aria-hidden />
            <ol className="space-y-16">
              {logoTimeline.map((l, i) => (
                <li key={l.year} className="relative pl-16 md:pl-24 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <div
                    className="absolute left-4 md:left-8 top-2 -translate-x-1/2 w-10 h-10 rounded-full bg-background ring-2 ring-primary flex items-center justify-center"
                    aria-hidden
                  >
                    <span className="text-[10px] font-semibold text-primary">{l.year}</span>
                  </div>
                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-7">
                      <h3 className="text-2xl md:text-3xl font-display italic mb-3">{l.version}</h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {l.text}
                      </p>
                    </div>
                    <div className="md:col-span-5">
                      <div className="rounded-2xl bg-white ring-1 ring-black/5 p-8 flex items-center justify-center min-h-[200px]">
                        <img
                          src={l.image}
                          alt={`Logomarca Igam ${l.year} — ${l.version}`}
                          loading="lazy"
                          className="max-h-40 w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Conceitos da marca atual */}
        <section className="mb-24 bg-card ring-1 ring-black/5 rounded-2xl p-8 md:p-14">
          <h2 className="text-2xl md:text-3xl font-display italic mb-2">Novos conceitos da logomarca</h2>
          <p className="text-sm text-muted-foreground mb-10 max-w-2xl">
            Identidade lançada em 2017, durante a Semana da Água.
          </p>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-white ring-1 ring-black/5 p-8 flex items-center justify-center">
                <img
                  src={logoConceitos.symbol}
                  alt="Símbolo Igam: três gotas formando um triângulo"
                  loading="lazy"
                  className="max-h-40 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-muted-foreground italic leading-relaxed">
                As três gotas representam o movimento e o ciclo da água e formam um triângulo que
                remete à bandeira de Minas Gerais. O símbolo pode ser aplicado isoladamente.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                  Paleta de cores
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {logoConceitos.palette.map((c) => (
                    <div key={c.hex} className="rounded-xl ring-1 ring-black/5 overflow-hidden">
                      <div className="h-20" style={{ backgroundColor: c.hex }} aria-hidden />
                      <div className="p-3 bg-background">
                        <p className="text-xs font-semibold">{c.label}</p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1">{c.hex}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{c.cmyk}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                  Tipografia
                </p>
                <div className="rounded-xl bg-background ring-1 ring-black/5 p-5 space-y-2">
                  <p className="text-2xl font-display italic text-primary">Igam <span className="text-[10px] not-italic font-mono text-muted-foreground align-middle ml-2">Fonte: criada</span></p>
                  <p className="font-medium">Instituto Mineiro de Gestão das Águas <span className="font-mono text-[10px] text-muted-foreground ml-2">Fonte: Calibri</span></p>
                </div>
              </div>

              <ul className="space-y-3">
                {logoConceitos.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                    <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Logomarcas comemorativas */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Logomarcas comemorativas
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl mb-10">
            O Igam desenvolveu identidades visuais especiais como parte das comemorações dos seus
            aniversários.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {logoComemorativas.map((c) => (
              <article key={c.year} className="rounded-2xl bg-card ring-1 ring-black/5 overflow-hidden">
                <div className="bg-white p-12 flex items-center justify-center min-h-[220px]">
                  <img
                    src={c.image}
                    alt={`Logomarca comemorativa Igam ${c.title} — ${c.year}`}
                    loading="lazy"
                    className="max-h-32 w-auto object-contain"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                    {c.year}
                  </p>
                  <h3 className="text-xl font-display italic mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
