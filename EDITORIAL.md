# DARK SIGNAL — publication guide

## Adding an article

Create one file at `content/articles/<slug>.md`. The lowercase filename becomes the article slug and URL, so do not add a separate `slug` field. The build validates the front matter, adds the article to the shared collection, and prerenders `/articles/<slug>` automatically.

Required front matter:

```yaml
title: "Titolo dell’articolo"
subtitle: "Sottotitolo"
category: machine
date: "2026-12-06"
publishedAt: "2026-12-06T09:30:00Z"
excerpt: "Sintesi per homepage e archivio."
coverImage: assets/datacenter.jpg
imageAlt: "Descrizione dell’immagine"
sources:
  - title: "Titolo della fonte"
    url: "https://example.org/source"
    publisher: "Editore"
    date: "2026-12-06"
tags:
  - tecnologia
```

Use one of the six category slugs in `src/data/categories.ts`. `date` and each source date refer to the original source publication; `publishedAt` is the UTC editorial publication time and controls homepage/archive ordering. The first source date must match `date`. Cover images must already exist under `public/`; use a path such as `assets/datacenter.jpg`. Reading time is calculated from the Markdown body.

The initial edition uses date-only `publishedAt` values and an internal `editionOrder` to retain its existing sequence; new articles must use a full UTC timestamp and should omit `editionOrder`.

Write the article body below the closing `---` using standard Markdown. The front page features the newest `publishedAt`, shows the next three articles in the briefing and the following three in the latest list. Older articles remain in category archives and search; they are not removed from the collection.

All article content lives in `content/articles/`. `src/data/articles.ts` provides the shared model and search helpers; do not add article records there.

`src/data/information.ts` contains the publication information pages. Every article source includes its URL, publisher and original publication date. Images remain local assets under `public/assets/`.

## Regole editoriali per le bozze generate

Queste regole guidano la scrittura dopo la selezione della fonte. Il generatore carica questa sezione per ogni bozza.

- Scrivi un articolo originale in italiano chiaro e misurato: non copiare il testo della fonte e non imitare la voce riconoscibile di altre testate.
+
+### Priorità editoriale DARK SIGNAL
+
+- A parità di qualità delle fonti, privilegia notizie riguardanti hacking, cybersecurity, operazioni APT, spyware, vulnerabilità, data breach, sorveglianza, infrastrutture critiche, cloud, telecomunicazioni, semiconduttori, AI governance e sicurezza nazionale.
+- Privilegia storie che mostrano rapporti di potere, concentrazione del controllo tecnologico, lock-in, gatekeeper, antitrust, lobbying, conflitti regolatori, dipendenze strategiche e interessi economici o geopolitici documentati.
+- Dai precedenza a documenti ufficiali, atti regolatori, decisioni di autorità pubbliche, rapporti investigativi, audit, sanzioni, procedimenti e divulgazioni tecniche verificabili.
+- Riduci la priorità di annunci di prodotto, partnership commerciali, eventi, conferenze, finanziamenti, campagne marketing e comunicazioni aziendali prive di impatto pubblico documentato.
+- Quando più fonti sono idonee, preferisci quella che evidenzia meglio conseguenze concrete per sicurezza, libertà digitali, privacy, concorrenza, sovranità tecnologica o equilibri geopolitici.
- Apri spiegando che cosa è successo; indica attori, data e contesto quando la fonte li documenta.
- Dai priorità a documenti e dichiarazioni di prima mano quando sono disponibili. Usa solo fatti sostenuti dal materiale della fonte selezionata. Se la fonte è un articolo di una testata, attribuisci le informazioni alla testata e le dichiarazioni all'organizzazione citata; non presentare il resoconto come documento primario o verifica indipendente. Distingui fatti confermati, accuse, previsioni e opinioni.
- Spiega la tecnologia rilevante e le conseguenze documentate per le persone, le istituzioni o gli equilibri di potere digitale. Collega la notizia a hacking, geopolitica digitale o AI solo quando la fonte sostiene il collegamento.
- Quando una decisione normativa o istituzionale viene presentata come fatto principale, spiega in una o due frasi che cosa comporta concretamente per lettori, aziende, enti pubblici o utenti finali.
- Riporta limiti e incertezze rilevanti indicati dalla fonte. Non inventare contesto, cause, numeri, citazioni, reazioni o fonti secondarie.
- Inserisci sempre almeno un paragrafo che descriva ciò che la fonte non chiarisce, non quantifica o non documenta.
- Evita formulazioni burocratiche o da comunicato stampa come "la decisione conferma tale valutazione", "le decisioni odierne" o frasi equivalenti. Preferisci spiegazioni descrittive e orientate alle conseguenze pratiche.
- Evita sensazionalismo e linguaggio promozionale. Non presentare le dichiarazioni di aziende o autorità come fatti verificati in modo indipendente.
- I titoli devono essere descrittivi ma informativi: privilegia l'impatto concreto della notizia rispetto alla semplice ripetizione del titolo della fonte.
- I tag devono includere, quando supportati dalla fonte, sia il tema tecnologico sia il tema istituzionale o regolatorio rilevante.
- Distingui la data originale della fonte dalla data editoriale. URL, editore e data della fonte nel front matter provengono dal feed selezionato, non dal testo generato.
- Usa titolo e sintesi descrittivi, paragrafi brevi e almeno due sezioni informative `##`. Non aggiungere link esterni nel corpo: la fonte selezionata è indicata nel front matter.

## Components

- `Header` manages desktop/mobile navigation and an accessible, keyboard-dismissable search dialog. Search runs locally on bundled articles.
- `Footer` provides publication links and editorial disclosure.
- `FeaturedArticle` uses a full-image editorial composition with headline, summary and metadata.
- `ArticleList` supports front-page columns or archive rows.
- `ArticleMetadata` renders Italian dates and reading time.
- `CategoryLabel` and `CategoryNavigation` link to the six category archives.
- `EditorialManifesto` presents the editorial position.
- `ArticleBody` renders Markdown to semantic HTML.
- `SourceList` distinguishes contextual sources from the body.
- `ArticlePage` includes article disclosure, related articles and previous/next links.

## Static deployment

Vite explicitly prerenders the information pages and category archives, and discovers article detail paths from `content/articles/*.md` during each build. Adding an article file is sufficient to include its detail page in the static output. No account, database or external search service is needed.

GitHub Pages deploys the static build when changes reach `main`. The RSS page is deliberately a placeholder; no feed is claimed to exist.

## Editorial automation

The editorial automation reads the official feeds configured in `editorial_engine/feeds.json`, checks recent items against existing article source URLs and titles, and asks OpenRouter to select one story from up to 12 candidates, with at most two from the same publisher. The feed list combines investigative technology reporting, cybersecurity, digital rights and geopolitics with primary institutional sources. After generation, a separate review call checks the article against the rules above and the selected source text. If the review cannot confirm compliance, generation stops without writing a file. The source publisher, URL and original publication date come from the feed; the engine does not let the model invent them.

To run locally, set `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` in the environment, then run:

```sh
python -m editorial_engine
```

For GitHub Actions, set the repository variable `OPENROUTER_MODEL` under **Settings → Secrets and variables → Actions → Variables**. Set it to the desired OpenRouter model ID in `provider/model[:variant]` format. Set `OPENROUTER_API_KEY` separately under **Secrets** on the same settings page. The workflow validates both values before installing dependencies or contacting the provider. No production model ID is hard-coded in the repository.

The workflow at `.github/workflows/editorial.yml` runs daily at 04:23 UTC (05:23/06:23 Rome) with backup schedules at 06:47 and 09:13 UTC that exit early if an article was already published that day, and can also be started manually from GitHub Actions. It validates the generated article with the existing site tests and production build, commits it to the branch used for the run, and uploads it as an artifact. A push to `main` triggers `.github/workflows/deploy.yml`, which builds and deploys the site to GitHub Pages; generated articles are therefore published automatically when the scheduled workflow succeeds.

This workflow detects duplicates against published Markdown articles. It has no persistent memory of rejected candidates.

### Avvio giornaliero: GitHub `schedule` non affidabile, trigger esterno

Sul repository `dark-signal` GitHub non ha mai emesso un solo evento `schedule` (verificato il 11 dicembre 2026 su 64 run, anche con un workflow di prova a cron ogni 10 minuti rimasto attivo circa 50 minuti). Un altro repository dello stesso account con cron settimanale funziona, quindi il problema è del repository e non della sintassi. I cron in `editorial.yml` restano come riserva, ma **l'avvio affidabile è un trigger esterno** che chiama `workflow_dispatch`:

1. Crea un fine-grained personal access token limitato al solo repository, permesso **Actions: Read and write**, con scadenza lunga. Annota la data di scadenza: alla scadenza l'automazione si ferma senza errori visibili.
2. Su un servizio di cron esterno (per esempio cron-job.org) crea un job:
   - URL: `https://api.github.com/repos/alfdagos/dark-signal/actions/workflows/editorial.yml/dispatches`
   - Metodo `POST`, body `{"ref":"main"}`
   - Header: `Authorization: Bearer <token>`, `Accept: application/vnd.github+json`, `Content-Type: application/json`
   - Orario: ogni giorno alle 05:30 Europe/Rome; un secondo job di riserva alle 09:00. Risposta attesa: HTTP 204.
3. Il workflow è idempotente: se esiste già un articolo con `publishedAt` di oggi (UTC) esce senza generare, quindi i job ripetuti non creano duplicati. Per forzare una nuova generazione usare **Run workflow** con `force` attivo.

Diagnosi se una mattina non esce l'articolo: Actions → Editorial automation → controllare se esiste un run con evento `workflow_dispatch` alle ore previste. Nessun run = job esterno o token (scaduto/revocato); run in errore = si apre una issue automatica con il link. Le impostazioni richieste sono Settings → Actions → General → **Read and write permissions**.

Non usare `timezone:` nel blocco `schedule` e non basarsi sul solo cron di GitHub: è best-effort e qui non è mai partito.

## Immagini di copertina

Le copertine sono file in `public/assets/` (consigliato `public/assets/covers/`, JPG/WebP, circa 1600×900, sotto 300 KB). Ogni immagine usabile dal generatore è registrata in `editorial_engine/covers.json` con percorso, testo alternativo descrittivo in italiano e le categorie per cui è adatta (una stessa immagine può servire più categorie):

```json
{ "file": "assets/covers/server-room.jpg", "alt": "Corridoio di una sala server illuminata di blu", "categories": ["breach", "infrastructure"] }
```

Per ogni nuovo articolo il generatore sceglie tra le immagini della sua categoria quella non usata o usata meno di recente (a parità, l'ordine del manifest). Un file mancante o una voce non valida viene scartata con un warning; se nessuna immagine è disponibile per la categoria si usa la mappa di ripiego `ARTICLE_ASSETS` in `publisher.py`. Un'immagine non registrata nel manifest non viene mai usata automaticamente.
