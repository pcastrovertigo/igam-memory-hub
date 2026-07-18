import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { directors } from "@/lib/site-data";

export const Route = createFileRoute("/diretores")({
  head: () => ({
    meta: [
      { title: "Galeria de Diretores · Centro de Memória IGAM-MG" },
      { name: "description", content: "Conheça os dirigentes que conduziram o Instituto Mineiro de Gestão das Águas ao longo de 30 anos." },
      { property: "og:title", content: "Galeria de Diretores · IGAM-MG" },
      { property: "og:description", content: "Dirigentes do IGAM ao longo de 30 anos." },
      { property: "og:url", content: "/diretores" },
    ],
    links: [{ rel: "canonical", href: "/diretores" }],
  }),
  component: DiretoresPage,
});

function DiretoresPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Gestão</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">Galeria de Diretores-Gerais</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            O Instituto Mineiro de Gestão das Águas (Igam) contou com a contribuição de diferentes
            gestores que ajudaram a construir e fortalecer sua trajetória institucional. A partir de
            2007, o Igam também passou a contar com a atuação de vice-diretores-gerais, que
            contribuíram para a condução e o desenvolvimento das ações do órgão.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {directors.map((d, i) => (
            <article key={`${d.name}-${i}`} className="group">
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-accent mb-5 flex items-center justify-center">
                {d.photo ? (
                  <img
                    src={d.photo as string}
                    alt={d.name}
                    loading="lazy"
                    width={512}
                    height={640}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                ) : (
                  <div className="text-center px-6">
                    <div className="font-display italic text-4xl text-muted-foreground/40 mb-2">in memoriam</div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Fotografia não disponível</p>
                  </div>
                )}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">{d.term}</p>
              <h3 className="text-xl font-display italic">
                {d.name}
                {d.inMemoriam && <span className="text-xs italic font-sans text-muted-foreground ml-2">(in memoriam)</span>}
              </h3>
              {d.viceDirector && (
                <p className="text-sm text-muted-foreground mt-2">
                  <span className="font-mono uppercase tracking-widest text-[9px] text-primary mr-1">Vice-Diretor-Geral</span>
                  {d.viceDirector}
                </p>
              )}
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
