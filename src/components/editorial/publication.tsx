import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { articles, categories, formatDate, type Article } from "@/data/articles";
export function CategoryLabel({ category }: { category: string }) {
  return (
    <Link className="category" to="/category/$category" params={{ category }}>
      {categories.find((c) => c.slug === category)?.name ?? category}
    </Link>
  );
}
export function ArticleMetadata({ article }: { article: Article }) {
  return (
    <div className="meta mono">
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span>/</span>
      <span>{article.readingTime} min di lettura</span>
    </div>
  );
}
export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article className="feature">
      <img src={article.coverImage} alt={article.imageAlt} fetchPriority="high" />
      <div className="feature-copy">
        <CategoryLabel category={article.category} />
        <Link to="/articles/$slug" params={{ slug: article.slug }}>
          <h2>{article.title}</h2>
        </Link>
        <p>{article.subtitle}</p>
        <ArticleMetadata article={article} />
        <Link className="read-link" to="/articles/$slug" params={{ slug: article.slug }}>
          LEGGI LA NOTIZIA <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
export function ArticleList({ items, compact = false }: { items: Article[]; compact?: boolean }) {
  return compact ? (
    <div className="archive-list">
      {items.map((a) => (
        <article className="archive-row" key={a.slug}>
          <Link to="/articles/$slug" params={{ slug: a.slug }}>
            <img src={a.coverImage} alt={a.imageAlt} loading="lazy" />
          </Link>
          <div>
            <CategoryLabel category={a.category} />
            <Link to="/articles/$slug" params={{ slug: a.slug }}>
              <h2 className="article-title">{a.title}</h2>
            </Link>
            <p>{a.excerpt}</p>
            <ArticleMetadata article={a} />
          </div>
          <ArrowUpRight size={24} />
        </article>
      ))}
    </div>
  ) : (
    <div className="article-grid">
      {items.map((a) => (
        <article className="article-item" key={a.slug}>
          <Link to="/articles/$slug" params={{ slug: a.slug }}>
            <img className="article-image" src={a.coverImage} alt={a.imageAlt} loading="lazy" />
          </Link>
          <CategoryLabel category={a.category} />
          <Link to="/articles/$slug" params={{ slug: a.slug }}>
            <h3 className="article-title">{a.title}</h3>
          </Link>
          <p>{a.excerpt}</p>
          <ArticleMetadata article={a} />
        </article>
      ))}
    </div>
  );
}
export function CategoryNavigation() {
  return (
    <section className="category-navigation" aria-label="Sezioni editoriali">
      {categories.map((c) => (
        <Link key={c.slug} to="/category/$category" params={{ category: c.slug }}>
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <ArrowUpRight size={19} />
        </Link>
      ))}
    </section>
  );
}
export function EditorialManifesto() {
  return (
    <section className="manifesto">
      <h2>
        NON CI INTERESSA COSA PROMETTE LA TECNOLOGIA.
        <br />
        <span>CI INTERESSA COSA CAMBIA.</span>
      </h2>
      <div>
        <span className="mono text-primary">IL NOSTRO PUNTO DI VISTA</span>
        <p>
          Guardiamo oltre gli annunci e le promesse. Seguiamo i dati, le infrastrutture e gli
          interessi. Per raccontare la tecnologia dalla parte di chi ne vive le conseguenze.
        </p>
        <Link className="read-link" to="/about">
          CONOSCI DARK SIGNAL <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
export function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="article-body">
      {article.body.map((b, i) =>
        b.type === "paragraph" ? (
          <p key={i}>{b.text}</p>
        ) : b.type === "h2" ? (
          <h2 key={i}>{b.text}</h2>
        ) : b.type === "h3" ? (
          <h3 key={i}>{b.text}</h3>
        ) : b.type === "quote" ? (
          <blockquote key={i}>{b.text}</blockquote>
        ) : (
          <figure key={i}>
            <img src={b.url} alt={b.alt} loading="lazy" />
            <figcaption className="mono image-credit">
              Immagine illustrativa generata con AI
            </figcaption>
          </figure>
        ),
      )}
    </div>
  );
}
export function SourceList({ article }: { article: Article }) {
  return (
    <section className="sources">
      <h2>Fonti e riferimenti</h2>
      <p>
        Documenti e comunicati su cui si basa questa sintesi. I fatti e le valutazioni sono
        attribuiti alle rispettive fonti; i testi originali sono consultabili ai link seguenti.
      </p>
      <ol>
        {article.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.title} ↗
            </a>
            <p className="mono">{s.publisher} / {formatDate(s.date)}</p>
          </li>
        ))}
      </ol>
      <Link className="read-link" to="/sources">
        IL NOSTRO METODO <ArrowRight size={15} />
      </Link>
    </section>
  );
}
export function RelatedArticles({ article }: { article: Article }) {
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .sort(
      (a, b) => Number(b.category === article.category) - Number(a.category === article.category),
    )
    .slice(0, 3);
  return (
    <section className="latest">
      <div className="section-heading">
        <h2>CONTINUA A LEGGERE</h2>
        <Link to="/archive">
          TUTTE LE STORIE <ArrowUpRight size={13} />
        </Link>
      </div>
      <ArticleList items={related} />
    </section>
  );
}
