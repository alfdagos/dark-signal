import datacenter from "@/assets/datacenter.jpg.asset.json";
import surveillance from "@/assets/surveillance.jpg.asset.json";
import hardware from "@/assets/hardware.jpg.asset.json";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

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
  /** Publication date of the primary source, not the date of this selection. */
  date: string;
  readingTime: number;
  excerpt: string;
  coverImage: string;
  imageAlt: string;
  body: BodyBlock[];
  sources: { title: string; url: string; publisher: string; date: string }[];
  tags: string[];
}
export const editionDate = "2026-12-05";
/** Original Italian summaries of identifiable online sources; no live news feed. */
export const articles: Article[] = [
{
  "slug": "iea-ai-data-center-elettricita-2030",
  "title": "L’AI spinge i consumi dei data center: la previsione dell’IEA per il 2030",
  "subtitle": "Nel rapporto Energy and AI, l’Agenzia internazionale dell’energia prevede una domanda elettrica dei data center più che raddoppiata entro il 2030.",
  "category": "machine",
  "date": "2025-04-10",
  "imageAlt": "Immagine illustrativa di un corridoio di data center",
  "excerpt": "945 TWh nel 2030: una proiezione dell’IEA, non un consumo già misurato. Il ruolo dell’AI e le incertezze della crescita.",
  "tags": [
    "AI",
    "energia",
    "data center"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "AI is set to drive surging electricity demand from data centres",
      "url": "https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works",
      "publisher": "IEA",
      "date": "2025-04-10"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 10 aprile 2025 l’Agenzia internazionale dell’energia (IEA) ha presentato il rapporto Energy and AI. Secondo le sue proiezioni, la domanda di elettricità dei data center nel mondo potrebbe più che raddoppiare entro il 2030, raggiungendo circa 945 terawattora: un volume leggermente superiore al consumo elettrico del Giappone indicato nel comunicato."
    },
    {
      "type": "h2",
      "text": "Una previsione, non un dato già osservato"
    },
    {
      "type": "paragraph",
      "text": "L’IEA identifica l’intelligenza artificiale come il principale motore di questa crescita. Per i data center ottimizzati per l’AI, il rapporto prevede una domanda elettrica più che quadruplicata entro il 2030. Il dato di 945 TWh riguarda però l’insieme dei data center, non soltanto quelli dedicati all’AI."
    },
    {
      "type": "paragraph",
      "text": "Negli Stati Uniti, secondo il rapporto, i data center potrebbero contribuire a quasi metà dell’aumento della domanda elettrica fino al 2030. Per soddisfare i nuovi consumi, l’IEA indica un insieme di fonti energetiche, con un ruolo importante per rinnovabili e gas naturale."
    },
    {
      "type": "h2",
      "text": "I limiti dello scenario"
    },
    {
      "type": "paragraph",
      "text": "Il comunicato sottolinea incertezze legate all’adozione dell’AI, ai miglioramenti di efficienza, all’andamento economico e ai colli di bottiglia delle reti energetiche. Descrive anche possibili benefici dell’AI per il settore energetico. Le cifre sono scenari del rapporto pubblicato nel 2025, non una conferma di ciò che accadrà né un aggiornamento successivo."
    }
  ],
  "coverImage": assetUrl(datacenter.url)
},
{
  "slug": "clearview-cnil-sanzione-2022",
  "title": "Clearview AI: la CNIL sanziona la raccolta di volti dalla rete",
  "subtitle": "Nel 2022 l’autorità francese ha imposto una multa di 20 milioni di euro e ordinato di fermare la raccolta senza base giuridica dei dati delle persone in Francia.",
  "category": "watched",
  "date": "2022-10-20",
  "imageAlt": "Immagine illustrativa di telecamere su una facciata",
  "excerpt": "Il provvedimento francese contro Clearview AI: raccolta di immagini online, diritti delle persone e cancellazione dei dati.",
  "tags": [
    "Clearview",
    "riconoscimento facciale",
    "privacy"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "Délibération SAN-2022-019 du 17 octobre 2022 — pubblicata il 20 ottobre 2022",
      "url": "https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000046444859",
      "publisher": "CNIL / Légifrance",
      "date": "2022-10-20"
    },
    {
      "title": "CNIL — Newsletter di ottobre 2022: sanzione Clearview AI",
      "url": "https://www.cnil.fr/sites/default/files/atoms/files/lettre_information_cnil_octobre_2022.html",
      "publisher": "CNIL",
      "date": "2022-10-20"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 20 ottobre 2022 è stata pubblicata su Légifrance la deliberazione SAN-2022-019 della CNIL, adottata il 17 ottobre. Il provvedimento riguarda Clearview AI, società che costruiva il proprio servizio di riconoscimento facciale raccogliendo immagini pubblicamente accessibili su Internet."
    },
    {
      "type": "h2",
      "text": "La sanzione e l’ordine di cancellazione"
    },
    {
      "type": "paragraph",
      "text": "La CNIL ha imposto una sanzione di 20 milioni di euro e ordinato alla società di cessare la raccolta e l’utilizzo, senza base giuridica, dei dati delle persone presenti in Francia, cancellando quelli già raccolti. La newsletter ufficiale della CNIL di ottobre 2022 riepiloga esplicitamente queste misure."
    },
    {
      "type": "paragraph",
      "text": "La deliberazione descrive immagini estratte da social network, siti professionali, blog e video online. Il fatto che una fotografia fosse accessibile sul web non forniva, secondo l’autorità nel caso esaminato, una base giuridica sufficiente per il trattamento contestato."
    },
    {
      "type": "h2",
      "text": "Un caso datato, non una nuova sanzione"
    },
    {
      "type": "paragraph",
      "text": "Il procedimento riguardava anche l’esercizio dei diritti delle persone e la collaborazione con l’autorità. Questa sintesi ricostruisce il provvedimento del 2022: non presenta la multa come una notizia del 2026 e non afferma di conoscere lo stato attuale dei ricorsi o dell’esecuzione della decisione."
    }
  ],
  "coverImage": assetUrl(surveillance.url)
},
{
  "slug": "edpb-modelli-ai-dati-personali",
  "title": "Modelli AI e dati personali: il parere dell’EDPB non concede un lasciapassare",
  "subtitle": "Il parere del 18 dicembre 2024 affronta anonimato, legittimo interesse e conseguenze dell’uso di dati trattati illecitamente.",
  "category": "machine",
  "date": "2024-12-18",
  "imageAlt": "Immagine illustrativa di circuiti e componenti di un server",
  "excerpt": "Un modello non è anonimo per definizione. L’EDPB chiede valutazioni caso per caso e un bilanciamento dei diritti.",
  "tags": [
    "AI",
    "GDPR",
    "dati personali"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "EDPB opinion on AI models: GDPR principles support responsible AI",
      "url": "https://www.edpb.europa.eu/news/edpb-opinion-on-ai-models-gdpr-principles-support-responsible-ai_en",
      "publisher": "EDPB",
      "date": "2024-12-18"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 18 dicembre 2024 il Comitato europeo per la protezione dei dati (EDPB) ha annunciato un parere sull’impiego dei dati personali nello sviluppo e nell’utilizzo dei modelli di intelligenza artificiale. Il documento risponde a una richiesta dell’autorità irlandese per favorire un’interpretazione comune in Europa."
    },
    {
      "type": "h2",
      "text": "Anonimo non significa soltanto senza nomi"
    },
    {
      "type": "paragraph",
      "text": "Per l’EDPB l’anonimato di un modello deve essere valutato caso per caso. Deve risultare molto improbabile sia identificare, direttamente o indirettamente, le persone i cui dati sono stati usati, sia estrarre tali dati personali interrogando il modello."
    },
    {
      "type": "h2",
      "text": "Il legittimo interesse richiede condizioni"
    },
    {
      "type": "paragraph",
      "text": "Il comunicato richiama un test in tre passaggi per valutare il legittimo interesse. Il trattamento deve essere strettamente necessario e rispettare il bilanciamento dei diritti. Tra gli elementi da considerare figurano il contesto della raccolta, il rapporto con la persona e le sue ragionevoli aspettative: la disponibilità pubblica di un dato non esaurisce la valutazione."
    },
    {
      "type": "paragraph",
      "text": "L’EDPB precisa inoltre che l’uso di dati trattati illecitamente nello sviluppo può incidere sulla liceità dell’impiego del modello, salvo il caso in cui questo sia stato debitamente anonimizzato. Il parere offre criteri di analisi, non un’autorizzazione generale né una decisione su tutti i modelli disponibili."
    }
  ],
  "coverImage": assetUrl(hardware.url)
},
{
  "slug": "23andme-ico-multa-dati-2025",
  "title": "23andMe, multa da 2,31 milioni di sterline per la protezione insufficiente dei dati",
  "subtitle": "Il 17 giugno 2025 l’ICO ha annunciato la sanzione dopo l’indagine sulla violazione del 2023, che ha coinvolto informazioni di 155.592 residenti britannici.",
  "category": "breach",
  "date": "2025-06-17",
  "imageAlt": "Immagine illustrativa di componenti elettronici e cablaggi",
  "excerpt": "L’autorità britannica contesta carenze nell’autenticazione e nella risposta all’attacco. La violazione risale al 2023.",
  "tags": [
    "23andMe",
    "data breach",
    "sicurezza"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "23andMe fined £2.31 million for failing to protect UK users’ genetic data",
      "url": "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data",
      "publisher": "ICO",
      "date": "2025-06-17"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 17 giugno 2025 l’Information Commissioner’s Office (ICO) ha annunciato una sanzione di 2,31 milioni di sterline contro 23andMe. L’autorità britannica ha indagato insieme al garante canadese sulla protezione dei dati dopo un attacco avvenuto nel 2023."
    },
    {
      "type": "h2",
      "text": "Credenziali riutilizzate e informazioni sensibili"
    },
    {
      "type": "paragraph",
      "text": "Secondo l’ICO, tra aprile e settembre 2023 un attaccante ha utilizzato credenziali rubate in precedenti violazioni di altri servizi, con una tecnica chiamata credential stuffing. L’accesso non autorizzato ha riguardato informazioni di 155.592 residenti nel Regno Unito. Le categorie di dati esposte variavano in base al contenuto di ciascun account."
    },
    {
      "type": "paragraph",
      "text": "Il comunicato elenca, tra le informazioni potenzialmente rivelate, nomi, anni di nascita, localizzazione dichiarata, immagini del profilo, origine etnica, alberi genealogici e rapporti sulla salute. Il numero citato riguarda i residenti britannici, non il totale mondiale degli utenti coinvolti."
    },
    {
      "type": "h2",
      "text": "Le carenze rilevate dall’autorità"
    },
    {
      "type": "paragraph",
      "text": "L’ICO ha contestato misure di autenticazione e verifica inadeguate, controlli insufficienti sull’accesso ai dati genetici grezzi e una risposta poco efficace alle minacce. Lo stesso comunicato precisa che, entro la fine del 2024, i miglioramenti apportati da 23andMe erano sufficienti a porre fine alle violazioni individuate nella decisione provvisoria. La sanzione del 2025 e l’attacco del 2023 sono eventi distinti."
    }
  ],
  "coverImage": assetUrl(hardware.url)
},
{
  "slug": "cma-cloud-concorrenza-2025",
  "title": "Cloud, la CMA conclude che la concorrenza non funziona bene",
  "subtitle": "La decisione finale del 31 luglio 2025 individua concentrazione del mercato, ostacoli al cambio di fornitore e problemi nelle licenze Microsoft.",
  "category": "infrastructure",
  "date": "2025-07-31",
  "imageAlt": "Immagine illustrativa di infrastrutture di un data center",
  "excerpt": "L’indagine britannica raccomanda di valutare interventi su Microsoft e AWS attraverso i poteri sui mercati digitali.",
  "tags": [
    "cloud",
    "CMA",
    "Microsoft",
    "AWS"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "Cloud services market investigation — Summary of final decision (PDF)",
      "url": "https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf",
      "publisher": "CMA",
      "date": "2025-07-31"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 31 luglio 2025 la Competition and Markets Authority (CMA) ha pubblicato la decisione finale dell’indagine sui servizi cloud. La sintesi ufficiale conclude che la concorrenza non funziona bene e individua effetti negativi per i clienti nel Regno Unito."
    },
    {
      "type": "h2",
      "text": "Concentrazione e difficoltà di cambiare fornitore"
    },
    {
      "type": "paragraph",
      "text": "L’autorità descrive mercati concentrati e una posizione forte di Microsoft e AWS. Individua inoltre barriere tecniche e commerciali che possono vincolare i clienti al fornitore scelto inizialmente, rendendo più difficile passare a un concorrente o utilizzare più servizi cloud."
    },
    {
      "type": "paragraph",
      "text": "La CMA ritiene che alcune pratiche di licenza di Microsoft riducano la competitività delle offerte cloud di AWS e Google quando incorporano determinati prodotti software Microsoft. Si tratta delle conclusioni dell’autorità nell’indagine, non di una nostra valutazione indipendente."
    },
    {
      "type": "h2",
      "text": "La raccomandazione non è già un nuovo obbligo"
    },
    {
      "type": "paragraph",
      "text": "Il gruppo d’indagine raccomanda di dare priorità a indagini per valutare l’eventuale designazione di Microsoft e AWS con strategic market status nei rispettivi servizi cloud. Questa sintesi riferisce la decisione del luglio 2025: non afferma che la designazione o gli interventi successivi siano già stati adottati e non copre gli sviluppi posteriori."
    }
  ],
  "coverImage": assetUrl(datacenter.url)
},
{
  "slug": "osi-definizione-open-source-ai-2024",
  "title": "L’OSI pubblica la prima versione stabile della definizione di Open Source AI",
  "subtitle": "Il 28 ottobre 2024 l’Open Source Initiative ha annunciato OSAID 1.0 dopo un percorso di ricerca e confronto con la comunità.",
  "category": "underground",
  "date": "2024-10-28",
  "imageAlt": "Immagine illustrativa di schede elettroniche",
  "excerpt": "La definizione introduce un riferimento per valutare l’apertura dei sistemi AI, compresa la trasparenza sui dati di addestramento.",
  "tags": [
    "open source",
    "AI",
    "OSI",
    "OSAID"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "The Open Source Initiative Announces the Release of the Industry’s First Open Source AI Definition",
      "url": "https://opensource.org/blog/the-open-source-initiative-announces-the-release-of-the-industrys-first-open-source-ai-definition",
      "publisher": "Open Source Initiative",
      "date": "2024-10-28"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 28 ottobre 2024, durante la conferenza All Things Open, l’Open Source Initiative (OSI) ha annunciato la disponibilità della versione 1.0 della Open Source AI Definition, indicata come OSAID. L’organizzazione la presenta come il risultato di ricerca, laboratori internazionali e un processo di progettazione con la comunità."
    },
    {
      "type": "h2",
      "text": "Un riferimento per valutare i sistemi"
    },
    {
      "type": "paragraph",
      "text": "Secondo il comunicato, la definizione serve come standard per valutazioni aperte e pubbliche sulla possibilità di considerare un sistema come Open Source AI. È una proposta dell’OSI per l’ecosistema, non una legge e non una certificazione automatica di ogni modello che si definisce aperto."
    },
    {
      "type": "paragraph",
      "text": "Tra i punti evidenziati nel comunicato figura la disponibilità di informazioni sufficienti sui dati di addestramento perché una persona competente possa ricreare un sistema sostanzialmente equivalente usando dati uguali o simili. La questione dell’accesso e della trasparenza sui dati è quindi parte del dibattito sull’apertura dell’AI."
    },
    {
      "type": "h2",
      "text": "Una versione con una data precisa"
    },
    {
      "type": "paragraph",
      "text": "L’OSI descrive la versione 1.0 come un punto di partenza per continuare il lavoro con le comunità. Questa notizia riguarda l’annuncio del 2024: non presume che tutti gli operatori abbiano adottato la definizione, né che il testo sia rimasto invariato negli anni successivi."
    }
  ],
  "coverImage": assetUrl(hardware.url)
},
{
  "slug": "edpb-riconoscimento-facciale-polizia-2023",
  "title": "Riconoscimento facciale e polizia: le garanzie richieste dall’EDPB",
  "subtitle": "Le linee guida definitive, adottate il 26 aprile 2023 e pubblicate il 17 maggio, analizzano necessità, proporzionalità e rischi per i diritti fondamentali.",
  "category": "watched",
  "date": "2023-05-17",
  "imageAlt": "Immagine illustrativa di telecamere in un contesto urbano",
  "excerpt": "I dati biometrici non sono semplici fotografie. Il documento europeo distingue gli impieghi e chiede basi giuridiche precise.",
  "tags": [
    "sorveglianza",
    "biometria",
    "riconoscimento facciale"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "Guidelines 05/2022 on the use of facial recognition technology in the area of law enforcement",
      "url": "https://www.edpb.europa.eu/documents/guideline/guidelines-052022-on-the-use-of-facial-recognition-technology-in-the-area-of_en",
      "publisher": "EDPB",
      "date": "2023-05-17"
    },
    {
      "title": "EDPB — Linee guida 05/2022, versione 2.0 (PDF)",
      "url": "https://www.edpb.europa.eu/system/files/documents/2023-05/edpb_guidelines_202304_frtlawenforcement_v2_en.pdf",
      "publisher": "EDPB",
      "date": "2023-04-26"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 17 maggio 2023 l’EDPB ha pubblicato la versione definitiva delle linee guida 05/2022 sull’uso del riconoscimento facciale da parte delle autorità di contrasto. Il documento, nella versione 2.0, era stato adottato il 26 aprile 2023 dopo la consultazione pubblica."
    },
    {
      "type": "h2",
      "text": "Identificare e autenticare non sono la stessa cosa"
    },
    {
      "type": "paragraph",
      "text": "Le linee guida distinguono l’autenticazione, che verifica un’identità, dall’identificazione di una persona attraverso confronti con un insieme di volti. La tecnologia può essere applicata a fotografie o video e comporta il trattamento di dati biometrici, una categoria particolare di dati personali."
    },
    {
      "type": "paragraph",
      "text": "Nel riepilogo iniziale, il Comitato segnala rischi di risultati errati e discriminazione, insieme a interferenze con privacy e altri diritti fondamentali. La disponibilità pubblica di una fotografia non rende automaticamente utilizzabili i dati biometrici che se ne possono ricavare."
    },
    {
      "type": "h2",
      "text": "Una base giuridica precisa e una valutazione concreta"
    },
    {
      "type": "paragraph",
      "text": "Secondo il documento, la base normativa deve indicare con chiarezza condizioni e circostanze d’uso. Necessità e proporzionalità vanno valutate nel singolo scenario; un obiettivo di interesse generale non giustifica da solo una limitazione dei diritti. Questa sintesi riguarda le linee guida del 2023, non è una ricostruzione completa della normativa o delle prassi attuali."
    }
  ],
  "coverImage": assetUrl(surveillance.url)
},
{
  "slug": "commissione-ue-minori-piattaforme-2025",
  "title": "Minori online: le linee guida UE chiedono account privati e meno meccanismi compulsivi",
  "subtitle": "Il 14 luglio 2025 la Commissione europea ha pubblicato raccomandazioni per la protezione dei minori sulle piattaforme nell’ambito del Digital Services Act.",
  "category": "manipulated",
  "date": "2025-07-14",
  "imageAlt": "Immagine illustrativa di circuiti che alimentano servizi digitali",
  "excerpt": "Account privati per impostazione iniziale, sistemi di raccomandazione meno rischiosi e limiti alle funzioni che favoriscono un uso eccessivo.",
  "tags": [
    "DSA",
    "minori",
    "social network",
    "algoritmi"
  ],
  "readingTime": 2,
  "sources": [
    {
      "title": "Commission publishes guidelines on the protection of minors",
      "url": "https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors",
      "publisher": "Commissione europea",
      "date": "2025-07-14"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Il 14 luglio 2025 la Commissione europea ha pubblicato linee guida sulla protezione dei minori ai sensi del Digital Services Act (DSA). Il documento propone misure per ridurre rischi come cyberbullismo, contenuti dannosi, pratiche commerciali manipolative e comportamenti problematici o di dipendenza."
    },
    {
      "type": "h2",
      "text": "Privacy iniziale e controllo sul feed"
    },
    {
      "type": "paragraph",
      "text": "Tra le raccomandazioni figurano account dei minori privati per impostazione predefinita, possibilità di bloccare o silenziare altri utenti e divieto di inserirli in gruppi senza consenso esplicito. La Commissione propone anche modifiche ai sistemi di raccomandazione per ridurre l’esposizione a contenuti dannosi e dare maggiore peso alle scelte esplicite dei ragazzi."
    },
    {
      "type": "paragraph",
      "text": "Le linee guida raccomandano di disattivare inizialmente funzioni che possono favorire un uso eccessivo, come autoplay, notifiche push e sequenze di interazioni da mantenere ogni giorno. Richiamano inoltre garanzie per i chatbot AI integrati nelle piattaforme e metodi di verifica o stima dell’età adeguati ai rischi."
    },
    {
      "type": "h2",
      "text": "Raccomandazioni, non conformità automatica"
    },
    {
      "type": "paragraph",
      "text": "Il comunicato precisa che seguire le linee guida è volontario e non garantisce automaticamente il rispetto del DSA. La Commissione le utilizzerà come riferimento per valutare la conformità all’articolo 28, paragrafo 1. Le indicazioni riguardano le piattaforme accessibili ai minori, con l’eccezione delle micro e piccole imprese prevista nella pagina ufficiale."
    }
  ],
  "coverImage": assetUrl(hardware.url)
}
];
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
