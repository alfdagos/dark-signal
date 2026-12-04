import { createFileRoute } from "@tanstack/react-router";
import { editorialHead } from "@/data/articles";
import { information } from "@/data/information";
import { InformationPage } from "@/components/editorial/information-page";
export const Route = createFileRoute("/about")({
  head: () => editorialHead("Chi siamo", information.about.subtitle),
  component: Page,
});
function Page() {
  return <InformationPage kind="about" />;
}
