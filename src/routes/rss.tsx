import { createFileRoute } from "@tanstack/react-router";
import { editorialHead } from "@/data/articles";
import { information } from "@/data/information";
import { InformationPage } from "@/components/editorial/information-page";
export const Route = createFileRoute("/rss")({
  head: () => editorialHead("RSS", information.rss.subtitle),
  component: Page,
});
function Page() {
  return <InformationPage kind="rss" />;
}
