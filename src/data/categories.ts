export const categorySlugs = [
  "breach",
  "machine",
  "watched",
  "manipulated",
  "infrastructure",
  "underground",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export const categories = [
  {
    slug: "breach",
    name: "BREACH",
    description: "Sicurezza informatica, hacking e criminalità digitale.",
  },
  {
    slug: "machine",
    name: "MACHINE",
    description: "Intelligenza artificiale, algoritmi e automazione.",
  },
  {
    slug: "watched",
    name: "WATCHED",
    description: "Privacy, sorveglianza e controllo digitale.",
  },
  {
    slug: "manipulated",
    name: "MANIPULATED",
    description: "Social network, disinformazione e manipolazione.",
  },
  {
    slug: "infrastructure",
    name: "INFRASTRUCTURE",
    description: "Cloud, reti e monopoli della tecnologia.",
  },
  {
    slug: "underground",
    name: "UNDERGROUND",
    description: "Cultura hacker, open source e alternative indipendenti.",
  },
] as const;
