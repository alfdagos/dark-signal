import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, Menu, X, Rss, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, searchArticles } from "@/data/articles";
import { CategoryLabel } from "./publication";
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);
  const results = searchArticles(query);
  const links = (
    <>
      <Link
        className="nav-link"
        to="/"
        activeProps={{ className: "nav-link text-primary" }}
        activeOptions={{ exact: true }}
      >
        HOME
      </Link>
      {categories.map((c) => (
        <Link
          className="nav-link"
          key={c.slug}
          to="/category/$category"
          params={{ category: c.slug }}
          activeProps={{ className: "nav-link text-primary" }}
        >
          {c.name}
        </Link>
      ))}
    </>
  );
  return (
    <>
      <a href="#main" className="skip-link">
        Vai al contenuto
      </a>
      <header className="container">
        <div className="topline mono">
          <span>
            <span className="live-dot" />
            GIORNALISMO TECNOLOGICO INDIPENDENTE
          </span>
          <span>VOL. 001 / ITALIA</span>
        </div>
        <div className="navbar">
          <Link to="/" className="small-logo" aria-label="DARK SIGNAL, homepage">
            DARK SIGNAL<span className="logo-marker">_</span>
          </Link>
          <nav className="desktop-nav" aria-label="Navigazione principale">
            {links}
          </nav>
          <div className="nav-tools">
            <Button
              variant="tool"
              size="icon"
              aria-label="Cerca articoli"
              title="Cerca articoli"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} />
            </Button>
            <Button variant="tool" size="icon" asChild>
              <Link to="/rss" aria-label="RSS" title="RSS">
                <Rss size={16} />
              </Link>
            </Button>
            <Button
              variant="tool"
              size="icon"
              className="mobile-trigger"
              aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navigazione mobile">
            {links}
            <Link className="nav-link" to="/archive">
              ARCHIVIO
            </Link>
          </nav>
        )}
      </header>
      <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="search-backdrop">
            <Dialog.Content
              className="search-panel"
              onOpenAutoFocus={(e) => {
                e.preventDefault();
                inputRef.current?.focus();
              }}
            >
              <div className="search-head">
                <Dialog.Title>Cerca nel segnale</Dialog.Title>
                <Dialog.Close asChild>
                  <Button variant="tool" size="icon" aria-label="Chiudi ricerca">
                    <X />
                  </Button>
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                Cerca tra gli articoli di DARK SIGNAL
              </Dialog.Description>
              <input
                ref={inputRef}
                className="search-input"
                aria-label="Cerca per titolo o argomento"
                placeholder="Titolo, argomento, parola chiave…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="search-count mono" aria-live="polite">
                {query ? `${results.length} RISULTATI` : "DAL NOSTRO ARCHIVIO"}
              </div>
              {results.length ? (
                results.map((a) => (
                  <div className="search-result" key={a.slug}>
                    <CategoryLabel category={a.category} />
                    <Link
                      to="/articles/$slug"
                      params={{ slug: a.slug }}
                      onClick={() => setSearchOpen(false)}
                    >
                      <h3>{a.title}</h3>
                    </Link>
                  </div>
                ))
              ) : (
                <p className="empty-state">Nessun articolo trovato. Prova un altro termine.</p>
              )}
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <Link className="footer-logo" to="/">
              DARK SIGNAL<span className="logo-marker">_</span>
            </Link>
            <p className="mono text-muted-foreground mt-2">TECHNOLOGY. POWER. CONSEQUENCES.</p>
          </div>
          <nav className="footer-links" aria-label="Informazioni editoriali">
            <Link to="/about">Chi siamo</Link>
            <Link to="/editorial-policy">Politica editoriale</Link>
            <Link to="/sources">Fonti e metodo</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/rss">
              RSS <ArrowUpRight size={11} className="inline" />
            </Link>
          </nav>
        </div>
        <div className="footer-bottom mono">
          <span>© 2026 DARK SIGNAL / INDIPENDENTE, PER SCELTA.</span>
          <span>
            EDIZIONE DIMOSTRATIVA · TESTI E IMMAGINI ASSISTITI DA AI · NON VERIFICATI DA UNA
            REDAZIONE UMANA
          </span>
        </div>
      </div>
    </footer>
  );
}
export function PublicationShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
