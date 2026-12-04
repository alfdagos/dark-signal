import { Link } from "@tanstack/react-router";
import { articles, type Article } from "@/data/articles";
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
        <span className="mono">DARK SIGNAL EDITORIAL DESK</span>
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
          EDIZIONE DIMOSTRATIVA — Testo assistito da AI, non verificato da una redazione umana. Non
          rappresenta un’inchiesta realmente svolta.
        </p>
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
