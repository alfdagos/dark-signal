import { createFileRoute, notFound } from "@tanstack/react-router";
import { getArticle, editorialHead } from "@/data/articles";
import { ArticlePage } from "@/components/editorial/article-page";
export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    editorialHead(
      loaderData?.title ?? "Articolo non disponibile",
      loaderData?.subtitle ?? "Questo articolo non è presente nell’archivio DARK SIGNAL.",
    ),
  component: Article,
});
function Article() {
  return <ArticlePage article={Route.useLoaderData()} />;
}
