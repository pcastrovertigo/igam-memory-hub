import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { archiveSample } from "@/lib/site-data";

export const Route = createFileRoute("/acervo")({
  head: () => ({
    meta: [
      { title: "Busca no Acervo · Centro de Memória IGAM-MG" },
      { name: "description", content: "Pesquise documentos, mapas, fotografias, vídeos e áudios do acervo histórico do IGAM-MG." },
      { property: "og:title", content: "Busca no Acervo · IGAM-MG" },
      { property: "og:description", content: "Pesquise o acervo histórico digitalizado do IGAM-MG." },
      { property: "og:url", content: "/acervo" },
    ],
    links: [{ rel: "canonical", href: "/acervo" }],
  }),
  component: AcervoPage,
});

const tipos = ["Todos", "Documento", "Mapa", "Fotografia", "Vídeo", "Áudio", "Relatório"];
const decadas = ["Todas", "1990", "2000", "2010", "2020"];

function AcervoPage() {
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("Todos");
  const [decada, setDecada] = useState("Todas");

  const results = useMemo(() => {
    return archiveSample.filter((item) => {
      if (tipo !== "Todos" && item.tipo !== tipo) return false;
      if (decada !== "Todas" && item.decada !== decada) return false;
      if (q && !item.titulo.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, tipo, decada]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-12 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Arquivo Vivo</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">Busca no Acervo</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Milhares de documentos históricos, mapas, fotografias e registros sonoros digitalizados,
            disponíveis para consulta pública.
          </p>
        </header>

        {/* Search panel */}
        <div className="bg-card ring-1 ring-black/5 rounded-2xl p-6 md:p-8 mb-10">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Pesquisar por título, palavra-chave, autor..."
            className="w-full text-lg bg-transparent border-b-2 border-border focus:border-primary outline-none pb-3 placeholder:text-muted-foreground/50"
          />
          <div className="flex flex-wrap gap-6 mt-6">
            <Filter label="Tipo" value={tipo} options={tipos} onChange={setTipo} />
            <Filter label="Década" value={decada} options={decadas} onChange={setDecada} />
            <div className="ml-auto self-end text-xs text-muted-foreground uppercase tracking-widest">
              {results.length} resultado{results.length === 1 ? "" : "s"}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-3">
          {results.map((r) => (
            <article
              key={r.titulo}
              className="bg-card ring-1 ring-black/5 rounded-xl p-5 flex flex-col md:flex-row gap-4 md:items-center hover:ring-primary/40 transition-all cursor-pointer"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary md:w-28 shrink-0">
                {r.tipo}
              </span>
              <h3 className="flex-1 font-medium">{r.titulo}</h3>
              <div className="flex gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>{r.tema}</span>
                <span>·</span>
                <span>{r.decada}</span>
              </div>
            </article>
          ))}
          {results.length === 0 && (
            <p className="text-center text-muted-foreground py-12 italic">Nenhum item encontrado.</p>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Filter({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm bg-accent rounded-lg px-3 py-2 border border-border outline-none focus:ring-2 focus:ring-primary/20"
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
