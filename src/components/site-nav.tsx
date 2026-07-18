import { Link } from "@tanstack/react-router";

const links = [
  { to: "/exposicoes", label: "Exposições" },
  { to: "/acervo", label: "Acervo" },
  { to: "/diretores", label: "Diretores" },
  { to: "/linha-do-tempo", label: "Linhas do Tempo" },
  { to: "/historia-oral", label: "História Oral" },
  { to: "/quiz", label: "Quiz" },
  { to: "/livro-de-visitas", label: "Livro de Visitas" },
] as const;

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm tracking-tighter">
            30
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight text-sm">IGAM Memória</span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">30 Anos</span>
          </div>
        </Link>
        <div className="hidden md:flex gap-7 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-primary transition-colors"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
