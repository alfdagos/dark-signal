import { createFileRoute } from "@tanstack/react-router";
import { editorialHead } from "@/data/articles";
import { information } from "@/data/information";
import { InformationPage } from "@/components/editorial/information-page";
export const Route = createFileRoute("/privacy")({
  head: () => editorialHead("Privacy", information.privacy.subtitle),
  component: Page,
});
function Page() {
  return <InformationPage kind="privacy" />;
}
