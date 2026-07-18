export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground/60 py-20 px-6 mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-4 max-w-sm">
          <h4 className="text-ink-foreground font-display italic text-3xl">IGAM-MG</h4>
          <p className="text-xs leading-relaxed italic">
            Instituto Mineiro de Gestão das Águas. Três décadas de compromisso com o patrimônio
            hídrico de Minas Gerais — um arquivo vivo em constante movimento.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 text-xs font-medium uppercase tracking-widest">
          <div className="space-y-3">
            <a href="#" className="block hover:text-ink-foreground transition-colors">Acervo Digital</a>
            <a href="#" className="block hover:text-ink-foreground transition-colors">Exposições</a>
            <a href="#" className="block hover:text-ink-foreground transition-colors">História Oral</a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block hover:text-ink-foreground transition-colors">Privacidade</a>
            <a href="#" className="block hover:text-ink-foreground transition-colors">Contato</a>
            <a href="#" className="block hover:text-ink-foreground transition-colors">Governo MG</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-ink-foreground/10 text-[10px] flex flex-col sm:flex-row gap-2 justify-between uppercase tracking-tighter">
        <span>© 2026 Instituto Mineiro de Gestão das Águas</span>
        <span>Belo Horizonte · Minas Gerais</span>
      </div>
    </footer>
  );
}
