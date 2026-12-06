import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { articles, editionDate, editorialHead, formatDate } from "@/data/articles";
import {
  ArticleList,
  ArticleMetadata,
  CategoryLabel,
  CategoryNavigation,
  EditorialManifesto,
  FeaturedArticle,
} from "@/components/editorial/publication";

export const Route = createFileRoute("/")({
  head: () =>
    editorialHead(
      "Tecnologia. Potere. Conseguenze.",
      "Le storie che raccontano cosa succede davvero dietro la tecnologia. AI, sorveglianza, cybersecurity e diritti digitali.",
    ),
  component: Index,
});

function Index() {
  const featured = articles[0];
  if (!featured) return null;

  const briefingArticles = articles.slice(1, 4);
  const latestArticles = articles.slice(4, 7);

  return (
    <div className="container">
      <section className="masthead">
        <h1>
          DARK SIGNAL<span className="logo-marker">_</span>
        </h1>
        <div className="masthead-bottom">
          <p className="mono tagline">TECHNOLOGY. POWER. CONSEQUENCES.</p>
          <p className="editorial-statement">
            Le storie che raccontano cosa succede davvero dietro la tecnologia.
          </p>
        </div>
      </section>

      <div className="section-heading">
        <h2>
          <span className="live-dot" />
          IN PRIMO PIANO
        </h2>
        <span className="mono text-muted-foreground">
          {formatDate(editionDate).toLocaleUpperCase("it")} / EDIZIONE 001
        </span>
      </div>

      <section className="feature-grid" aria-label="In primo piano">
        <FeaturedArticle article={featured} />
        <aside className="briefing">
          <div className="briefing-title mono">
            <span>DALLE FONTI</span>
            <span>↙</span>
          </div>
          {briefingArticles.map((article) => (
            <article className="brief-item" key={article.slug}>
              <CategoryLabel category={article.category} />
              <Link to="/articles/$slug" params={{ slug: article.slug }}>
                <h3>{article.title}</h3>
              </Link>
              <p>{article.excerpt}</p>
              <ArticleMetadata article={article} />
            </article>
          ))}
        </aside>
      </section>

      <section className="latest">
        <div className="section-heading">
          <h2>
            <span className="live-dot" />
            ULTIME SEGNALAZIONI
          </h2>
          <Link to="/archive">
            TUTTO L’ARCHIVIO <ArrowUpRight size={14} />
          </Link>
        </div>
        <ArticleList items={latestArticles} />
      </section>

      <div className="section-heading">
        <h2>SEGUI LE FREQUENZE</h2>
        <span className="mono text-muted-foreground">SEI MODI DI LEGGERE IL PRESENTE</span>
      </div>
      <CategoryNavigation />
      <EditorialManifesto />
    </div>
  );
}
