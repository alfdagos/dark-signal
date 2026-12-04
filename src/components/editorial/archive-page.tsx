import { useState } from "react";
import { categories, searchArticles } from "@/data/articles";
import { Button } from "@/components/ui/button";
import { ArticleList } from "./publication";
export function ArchivePage({ category }: { category?: string }) {
  const [filter, setFilter] = useState("all");
  const current = categories.find((c) => c.slug === category);
  const items = searchArticles("", category ?? filter);
  return (
    <div className="container">
      <header className="page-heading">
        <span className="mono text-primary">
          {current ? "SEZIONE EDITORIALE" : "TUTTE LE FREQUENZE"}
        </span>
        <h1>{current?.name ?? "L’archivio del segnale."}</h1>
        <p>
          {current?.description ??
            "Le storie, le domande e le conseguenze. Tutti i testi della nostra prima edizione dimostrativa."}
        </p>
      </header>
      {!category && (
        <div className="filters" aria-label="Filtra per categoria">
          <Button
            variant="editorial"
            data-active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            TUTTE
          </Button>
          {categories.map((c) => (
            <Button
              variant="editorial"
              key={c.slug}
              data-active={filter === c.slug}
              onClick={() => setFilter(c.slug)}
            >
              {c.name}
            </Button>
          ))}
        </div>
      )}
      <ArticleList compact items={items} />
    </div>
  );
}
