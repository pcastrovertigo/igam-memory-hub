import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/livro-de-visitas")({
  head: () => ({
    meta: [
      { title: "Livro de Visitas · Centro de Memória IGAM-MG" },
      { name: "description", content: "Deixe sua mensagem no Livro de Visitas do Centro de Memória do Igam — celebrando os 30 anos do Instituto." },
      { property: "og:title", content: "Livro de Visitas · 30 Anos IGAM-MG" },
      { property: "og:description", content: "Registre sua passagem pelo Centro de Memória do Igam." },
      { property: "og:url", content: "/livro-de-visitas" },
    ],
    links: [{ rel: "canonical", href: "/livro-de-visitas" }],
  }),
  component: GuestbookPage,
});

type Entry = {
  id: string;
  name: string;
  origin: string | null;
  message: string;
  created_at: string;
};

function GuestbookPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("guestbook_entries")
      .select("id, name, origin, message, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      console.error(error);
      toast.error("Não foi possível carregar as mensagens.");
    } else {
      setEntries(data ?? []);
    }
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 3) {
      toast.error("Preencha nome e mensagem.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("guestbook_entries").insert({
      name: name.trim(),
      origin: origin.trim() || null,
      message: message.trim(),
    });
    setSubmitting(false);
    if (error) {
      console.error(error);
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      return;
    }
    toast.success("Sua mensagem foi registrada. Obrigado pela visita!");
    setName("");
    setOrigin("");
    setMessage("");
    await load();
  };

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <header className="mb-14 animate-fade-up max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">
            Participação pública
          </p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">
            Livro de Visitas
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Deixe sua mensagem, lembrança ou homenagem. As palavras de quem visita o Centro de
            Memória passam a fazer parte da história do Igam.
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Form */}
          <aside className="lg:col-span-5">
            <form
              onSubmit={onSubmit}
              className="bg-card ring-1 ring-black/5 rounded-2xl p-8 sticky top-24 space-y-5"
            >
              <h2 className="text-2xl font-display italic mb-2">Assine o livro</h2>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">
                  Cidade / Instituição
                </label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  maxLength={80}
                  placeholder="Opcional"
                  className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-2">
                  Mensagem *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={600}
                  required
                  rows={5}
                  className="w-full bg-background border border-border rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                />
                <p className="font-mono text-[10px] text-muted-foreground mt-2 text-right">
                  {message.length}/600
                </p>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {submitting ? "Enviando..." : "Assinar o livro"}
              </button>
            </form>
          </aside>

          {/* Entries */}
          <section className="lg:col-span-7">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-2xl font-display italic">Mensagens recentes</h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {entries.length} {entries.length === 1 ? "registro" : "registros"}
              </span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 rounded-2xl bg-accent animate-pulse" />
                ))}
              </div>
            ) : entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                <p className="font-display italic text-2xl text-muted-foreground mb-2">
                  Seja o primeiro
                </p>
                <p className="text-sm text-muted-foreground">
                  Ainda não há mensagens registradas. Deixe a sua.
                </p>
              </div>
            ) : (
              <ul className="space-y-5">
                {entries.map((e) => (
                  <li key={e.id} className="bg-card ring-1 ring-black/5 rounded-2xl p-6">
                    <blockquote className="text-base italic leading-relaxed text-foreground/85 mb-4">
                      &ldquo;{e.message}&rdquo;
                    </blockquote>
                    <footer className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
                      <div>
                        <p className="font-medium text-sm">{e.name}</p>
                        {e.origin && (
                          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                            {e.origin}
                          </p>
                        )}
                      </div>
                      <time className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {fmt(e.created_at)}
                      </time>
                    </footer>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
