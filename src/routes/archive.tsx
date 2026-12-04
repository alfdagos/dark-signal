import { createFileRoute } from "@tanstack/react-router";
import { editorialHead } from "@/data/articles";
import { ArchivePage } from "@/components/editorial/archive-page";
export const Route = createFileRoute("/archive")({
  head: () =>
    editorialHead(
      "Archivio",
      "Tutte le storie di DARK SIGNAL. Esplora gli articoli per tema e categoria.",
    ),
  component: ArchivePage,
});
