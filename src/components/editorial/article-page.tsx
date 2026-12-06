import { Link } from "@tanstack/react-router";
import { articles, editionDate, formatDate, type Article } from "@/data/articles";
import {
  CategoryLabel,
  ArticleMetadata,
  ArticleBody,
  SourceList,
  RelatedArticles,
} from "./publication";
export function ArticlePage({ article }: { article: Article }) {
  const index = articles.findIndex((a) => a.slug === article.slug);
  const previous = articles[index - 1];
  const next = articles[index + 1];
  return (
    <article className="container">
      <header className="article-heading">
        <CategoryLabel category={article.category} />
        <h1>{article.title}</h1>
        <p className="subtitle">{article.subtitle}</p>
        <span className="mono">DARK SIGNAL / RASSEGNA DA FONTI ONLINE</span>
        <ArticleMetadata article={article} />
      </header>
      <img
        className="article-cover"
        src={article.coverImage}
        alt={article.imageAlt}
        fetchPriority="high"
      />
      <p className="mono image-credit">
        IMMAGINE ILLUSTRATIVA GENERATA CON AI / NON DOCUMENTA UN LUOGO REALE
      </p>
      <div className="reading-column">
        <p className="demo-note">
          SINTESI DA FONTI REALI — Rielaborazione in italiano assistita da AI, non un’inchiesta
          originale né un fact-checking umano indipendente. La data dell’articolo è quella della
          fonte; selezione del {formatDate(editionDate)}. Non comprende eventuali sviluppi successivi.
        </p>
        {article.sources[0] && (
          <p>
            Fonte principale: {article.sources[0].publisher} · {formatDate(article.sources[0].date)}.
            {" "}<a className="read-link" href={article.sources[0].url} target="_blank" rel="noopener noreferrer">
              LEGGI IL DOCUMENTO ORIGINALE ↗
            </a>
          </p>
        )}
        <ArticleBody article={article} />
        <SourceList article={article} />
      </div>
      <nav className="prev-next" aria-label="Articoli precedente e successivo">
        {previous ? (
          <Link to="/articles/$slug" params={{ slug: previous.slug }}>
            <span className="mono">← ARTICOLO PRECEDENTE</span>
            {previous.title}
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link to="/articles/$slug" params={{ slug: next.slug }}>
            <span className="mono">ARTICOLO SUCCESSIVO →</span>
            {next.title}
          </Link>
        )}
      </nav>
      <RelatedArticles article={article} />
    </article>
  );
}
