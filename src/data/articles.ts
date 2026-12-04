import datacenter from "@/assets/datacenter.jpg.asset.json";
import surveillance from "@/assets/surveillance.jpg.asset.json";
import hardware from "@/assets/hardware.jpg.asset.json";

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
  { slug: "watched", name: "WATCHED", description: "Privacy, sorveglianza e controllo digitale." },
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
export type CategorySlug = (typeof categories)[number]["slug"];
export type BodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string }
  | { type: "image"; url: string; alt: string };
export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: CategorySlug;
  date: string;
  readingTime: number;
  excerpt: string;
  coverImage: string;
  imageAlt: string;
  body: BodyBlock[];
  sources: { title: string; url: string }[];
  tags: string[];
}
const definitions: Omit<Article, "body" | "sources" | "tags">[] = [
  {
    slug: "il-prezzo-invisibile-dell-intelligenza-artificiale",
    title: "Il prezzo invisibile dell’intelligenza artificiale",
    subtitle:
      "Mentre l’AI entra in ogni aspetto della nostra vita, pochi si chiedono chi controlla le infrastrutture, i dati e il potere che la rendono possibile.",
    category: "machine",
    date: "2026-12-04",
    readingTime: 12,
    excerpt:
      "Dietro ogni risposta di un chatbot ci sono infrastrutture, risorse e rapporti di potere. È il momento di guardarli da vicino.",
    coverImage: datacenter.url,
    imageAlt: "Un corridoio tra file di server in un data center",
  },
  {
    slug: "sorveglianza-in-abbonamento",
    title: "La sorveglianza è diventata un servizio in abbonamento",
    subtitle:
      "Telecamere connesse, analisi automatica e archivi nel cloud: il controllo degli spazi pubblici ha un nuovo modello di business.",
    category: "watched",
    date: "2026-12-03",
    readingTime: 8,
    excerpt:
      "Le telecamere non si limitano più a registrare. Osservano, classificano e vendono nuove possibilità di controllo.",
    coverImage: surveillance.url,
    imageAlt: "Telecamere di sorveglianza su una facciata di cemento",
  },
  {
    slug: "corsa-ai-dati-ai",
    title: "Il lato oscuro della corsa ai dati per addestrare l’AI",
    subtitle:
      "La materia prima dell’intelligenza artificiale viene dalle nostre conversazioni, dalle immagini e dal lavoro di altri.",
    category: "machine",
    date: "2026-12-02",
    readingTime: 10,
    excerpt:
      "Chi decide cosa può essere raccolto? E cosa succede quando il consenso arriva dopo l’addestramento?",
    coverImage: hardware.url,
    imageAlt: "Schede elettroniche e collegamenti all’interno di un server",
  },
  {
    slug: "data-breach-problema-di-tutti",
    title: "Quando un data breach diventa un problema di tutti",
    subtitle:
      "Una fuga di dati non finisce con il comunicato dell’azienda. Le conseguenze possono durare anni.",
    category: "breach",
    date: "2026-12-01",
    readingTime: 7,
    excerpt:
      "Password, identità e informazioni personali: il costo di una violazione si misura nelle vite delle persone.",
    coverImage: hardware.url,
    imageAlt: "Cablaggi e circuiti di una rete informatica",
  },
  {
    slug: "internet-non-e-piu-quello-di-prima",
    title: "Internet non è più il luogo che ricordavamo",
    subtitle:
      "La rete aperta resiste, ma sempre più percorsi passano attraverso poche infrastrutture private.",
    category: "infrastructure",
    date: "2026-11-30",
    readingTime: 9,
    excerpt:
      "Dalle dorsali al cloud, una mappa del potere che tiene insieme la nostra vita online.",
    coverImage: datacenter.url,
    imageAlt: "Infrastruttura fisica di un data center",
  },
  {
    slug: "open-source-sfida-ai-giganti",
    title: "Gli strumenti open source che sfidano i giganti",
    subtitle: "Progetti piccoli, comunità ostinate e codice aperto: un’altra tecnologia è già qui.",
    category: "underground",
    date: "2026-11-29",
    readingTime: 6,
    excerpt:
      "Fuori dalle piattaforme dominanti, qualcuno continua a costruire alternative. Senza chiedere il permesso.",
    coverImage: hardware.url,
    imageAlt: "Hardware aperto e circuiti elettronici",
  },
  {
    slug: "riconoscimento-facciale-permesso",
    title: "Il riconoscimento facciale non ha più bisogno di chiederti il permesso",
    subtitle:
      "Le nuove tecnologie di sorveglianza stanno trasformando gli spazi pubblici in infrastrutture di raccolta dati.",
    category: "watched",
    date: "2026-11-28",
    readingTime: 11,
    excerpt:
      "Il volto come identificatore: cosa cambia quando camminare per strada significa lasciare una traccia biometrica.",
    coverImage: surveillance.url,
    imageAlt: "Telecamere puntate verso uno spazio urbano",
  },
  {
    slug: "algoritmi-e-attenzione",
    title: "Il tuo prossimo pensiero è già nel feed",
    subtitle:
      "Le piattaforme non decidono solo cosa vediamo. Contribuiscono a definire ciò che consideriamo importante.",
    category: "manipulated",
    date: "2026-11-27",
    readingTime: 8,
    excerpt:
      "L’economia dell’attenzione, tra raccomandazioni automatiche e scelte che sembrano nostre.",
    coverImage: hardware.url,
    imageAlt: "Dettagli dei circuiti che alimentano le piattaforme digitali",
  },
];
const sourceSets: Record<CategorySlug, { title: string; url: string }[]> = {
  machine: [
    { title: "AI Now Institute — ricerca su AI e potere", url: "https://ainowinstitute.org/" },
    {
      title: "International Energy Agency — Energy and AI",
      url: "https://www.iea.org/reports/energy-and-ai",
    },
  ],
  watched: [
    {
      title: "European Data Protection Board — linee guida e documenti",
      url: "https://www.edpb.europa.eu/",
    },
    {
      title: "Electronic Frontier Foundation — sorveglianza",
      url: "https://www.eff.org/issues/surveillance",
    },
  ],
  breach: [
    { title: "ENISA — minacce e sicurezza informatica", url: "https://www.enisa.europa.eu/" },
    {
      title: "Garante per la protezione dei dati personali",
      url: "https://www.garanteprivacy.it/",
    },
  ],
  infrastructure: [
    { title: "Internet Society — ricerca sulla rete", url: "https://www.internetsociety.org/" },
    { title: "RIPE NCC — infrastruttura e misurazioni", url: "https://www.ripe.net/" },
  ],
  underground: [
    { title: "Free Software Foundation — software libero", url: "https://www.fsf.org/" },
    { title: "Open Source Initiative — principi e definizioni", url: "https://opensource.org/" },
  ],
  manipulated: [
    { title: "AlgorithmWatch — ricerca sugli algoritmi", url: "https://algorithmwatch.org/" },
    {
      title: "Commissione europea — Digital Services Act",
      url: "https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package",
    },
  ],
};
const categoryBody: Record<CategorySlug, BodyBlock[]> = {
  machine: [
    {
      type: "paragraph",
      text: "L’intelligenza artificiale viene spesso raccontata come qualcosa di immateriale: un modello, una risposta, una promessa. Ma ogni sistema ha un luogo fisico. Ha server da alimentare, reti da mantenere, persone che preparano dati e aziende che controllano l’accesso.",
    },
    { type: "h2", text: "La tecnologia ha un indirizzo" },
    {
      type: "paragraph",
      text: "Osservare le infrastrutture significa cambiare domanda. Non soltanto «che cosa può fare questo modello?», ma «chi può permettersi di costruirlo, chi ne stabilisce le condizioni e chi sopporta le conseguenze?». Il cloud non cancella questi rapporti: li rende meno visibili.",
    },
    {
      type: "quote",
      text: "L’intelligenza artificiale non vive nella nuvola. Vive dentro un sistema di scelte, risorse e potere.",
    },
    { type: "h2", text: "I dati non sono una risorsa neutrale" },
    {
      type: "paragraph",
      text: "La raccolta di contenuti e il lavoro necessario a renderli utilizzabili sollevano questioni di consenso, diritti e remunerazione. Definire i dati una materia prima rischia di nascondere il fatto che spesso sono il risultato della vita e del lavoro di qualcuno.",
    },
  ],
  watched: [
    {
      type: "paragraph",
      text: "Una telecamera su un muro è un oggetto visibile. Il sistema a cui è collegata, molto meno. La registrazione può essere soltanto il primo passaggio: vengono poi l’archiviazione, l’analisi e la possibilità di collegare immagini a identità o comportamenti.",
    },
    { type: "h2", text: "Dal vedere al classificare" },
    {
      type: "paragraph",
      text: "Quando lo spazio pubblico diventa una fonte di dati, la distinzione tra sicurezza e osservazione sistematica si fa più sottile. Le domande importanti riguardano finalità, tempi di conservazione, accesso alle immagini e possibilità di contestare una decisione.",
    },
    {
      type: "quote",
      text: "Non basta sapere che una telecamera è accesa. Bisogna sapere chi guarda, che cosa conserva e perché.",
    },
    { type: "h2", text: "Il consenso non può essere un dettaglio" },
    {
      type: "paragraph",
      text: "Un cartello non risponde a tutte le domande. Chi attraversa uno spazio deve poter conoscere le regole del trattamento e i propri diritti. Le garanzie devono essere verificabili, non soltanto promesse in una presentazione commerciale.",
    },
  ],
  breach: [
    {
      type: "paragraph",
      text: "Una violazione dei dati viene spesso descritta come un incidente circoscritto. Per chi vede esposte le proprie informazioni, invece, non esiste sempre un momento preciso in cui il problema finisce.",
    },
    { type: "h2", text: "Le conseguenze fuori dal comunicato" },
    {
      type: "paragraph",
      text: "Informazioni sottratte possono essere riutilizzate per tentativi di truffa, furti di identità e campagne mirate. Il danno dipende dal tipo di dati e dal contesto: non tutte le violazioni sono equivalenti.",
    },
    {
      type: "quote",
      text: "Una password si cambia. Una storia personale esposta non si può reimpostare.",
    },
    { type: "h2", text: "La responsabilità dopo l’incidente" },
    {
      type: "paragraph",
      text: "Informazioni tempestive, indicazioni concrete e trasparenza su ciò che è accaduto sono parte della risposta. La sicurezza riguarda anche come un’organizzazione si prende cura delle persone coinvolte.",
    },
  ],
  infrastructure: [
    {
      type: "paragraph",
      text: "La rete sembra accessibile ovunque, ma non è distribuita in modo uniforme. Cavi, punti di interscambio e data center definiscono una geografia concreta, con dipendenze e punti di concentrazione.",
    },
    { type: "h2", text: "Una rete, molti proprietari" },
    {
      type: "paragraph",
      text: "I servizi quotidiani si appoggiano spesso agli stessi fornitori. La comodità può trasformarsi in dipendenza quando migrare diventa difficile o quando un’interruzione si propaga tra servizi apparentemente separati.",
    },
    { type: "quote", text: "La rete è aperta solo quanto le alternative che restano praticabili." },
    { type: "h2", text: "Che cosa significa scegliere" },
    {
      type: "paragraph",
      text: "Interoperabilità, standard aperti e portabilità dei dati non sono dettagli per specialisti. Determinano la possibilità di cambiare servizio e costruire strumenti che non richiedano il permesso di un intermediario dominante.",
    },
  ],
  underground: [
    {
      type: "paragraph",
      text: "Esiste una tecnologia che non occupa le copertine dei lanci commerciali. È fatta di manutenzione, documentazione e persone che collaborano a distanza. Il codice aperto permette di studiare, modificare e condividere gli strumenti.",
    },
    { type: "h2", text: "L’alternativa è un lavoro collettivo" },
    {
      type: "paragraph",
      text: "Avere il codice a disposizione non elimina tutti i problemi. Servono risorse per mantenere i progetti, rispondere alle vulnerabilità e accogliere nuove persone. La sostenibilità conta quanto la licenza.",
    },
    {
      type: "quote",
      text: "L’indipendenza digitale non è un prodotto da comprare. È una pratica da mantenere.",
    },
    { type: "h2", text: "Oltre la promessa dell’autonomia" },
    {
      type: "paragraph",
      text: "Le alternative più utili non sono quelle che promettono di risolvere tutto. Sono quelle che rendono comprensibili i propri limiti e lasciano a chi le usa un margine reale di scelta.",
    },
  ],
  manipulated: [
    {
      type: "paragraph",
      text: "Ogni feed è una selezione. Il suo ordine dipende da obiettivi, segnali e criteri che non coincidono necessariamente con quelli di chi lo legge. La visibilità è una forma di potere.",
    },
    { type: "h2", text: "Chi decide che cosa conta" },
    {
      type: "paragraph",
      text: "I sistemi di raccomandazione possono privilegiare contenuti capaci di trattenere l’attenzione. Questo non significa che ogni suggerimento sia manipolazione, ma richiede trasparenza su incentivi e conseguenze.",
    },
    {
      type: "quote",
      text: "Quando tutto compete per la tua attenzione, anche il silenzio diventa una scelta politica.",
    },
    { type: "h2", text: "Rendere visibili le regole" },
    {
      type: "paragraph",
      text: "Accesso alla ricerca, possibilità di scegliere feed non personalizzati e spiegazioni comprensibili sono strumenti importanti. Non restituiscono automaticamente il controllo, ma rendono possibile discutere di come viene esercitato.",
    },
  ],
};
export const articles: Article[] = definitions.map((a) => ({
  ...a,
  body: [
    ...categoryBody[a.category],
    { type: "image", url: a.coverImage, alt: a.imageAlt },
    { type: "h3", text: "Le domande che restano aperte" },
    {
      type: "paragraph",
      text: "Questo testo dimostrativo propone una prospettiva editoriale, non documenta un’inchiesta svolta. Per trasformarlo in un articolo pubblicabile servono fonti puntuali, riscontri indipendenti, interviste e una verifica delle affermazioni. La trasparenza parte anche da qui.",
    },
  ],
  sources: sourceSets[a.category],
  tags: [a.category, "diritti digitali", "potere"],
}));
export function searchArticles(query: string, category?: string) {
  const normalized = query.trim().toLocaleLowerCase("it");
  return articles.filter(
    (a) =>
      (!category || category === "all" || a.category === category) &&
      `${a.title} ${a.subtitle} ${a.excerpt} ${a.tags.join(" ")}`
        .toLocaleLowerCase("it")
        .includes(normalized),
  );
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
export function editorialHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — DARK SIGNAL` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — DARK SIGNAL` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
