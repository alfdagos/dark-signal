import { createFileRoute, notFound } from "@tanstack/react-router";
import { categories, editorialHead } from "@/data/articles";
import { ArchivePage } from "@/components/editorial/archive-page";
export const Route = createFileRoute("/category/$category")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.category);
    if (!category) throw notFound();
    return category;
  },
  head: ({ loaderData }) =>
    editorialHead(
      loaderData?.name ?? "Sezione non disponibile",
      loaderData?.description ?? "Le sezioni editoriali di DARK SIGNAL.",
    ),
  component: Category,
});
function Category() {
  const category = Route.useLoaderData();
  return <ArchivePage key={category.slug} category={category.slug} />;
}
