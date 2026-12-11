# Guida tecnica per l'automazione editoriale di Abruzzo diVino

**Stato:** documento di ricognizione e progetto tecnico. Non definisce ancora le regole editoriali di Abruzzo diVino: tono, criteri di selezione, categorie e struttura degli articoli restano decisioni da prendere con l'utente.

## Obiettivo e limiti

La guida descrive il flusso di DARK SIGNAL che può essere riutilizzato per automatizzare raccolta delle fonti, selezione di una notizia, redazione e validazione di una bozza. Distingue quel nucleo tecnico dalle parti che sono specifiche della testata e registra ciò che è osservabile pubblicamente su Abruzzo diVino.

Non si assume che il sito pubblico sia il repository di produzione, che la sua struttura editoriale attuale sia definitiva o che le regole di DARK SIGNAL siano adatte a una pubblicazione enogastronomica. Prima di scrivere nel sito serviranno accesso al repository/CMS corretto e un contratto di output confermato.

## Abruzzo diVino: osservazioni sul sito pubblico

Le seguenti informazioni sono state verificate sulle pagine pubbliche il 9 dicembre 2026; descrivono ciò che il sito espone, non regole da applicare automaticamente alla futura redazione.

| Osservazione | Fonte primaria |
|---|---|
| La home presenta sezioni per cantine, vini, territorio, sapori, eventi e blog. | [Home](https://www.abruzzodivino.it/) |
| La pagina Chi siamo descrive il progetto come editoriale e orientato alla valorizzazione delle eccellenze enogastronomiche abruzzesi. È una descrizione pubblicata dal sito, non una policy editoriale completa. | [Chi siamo](https://www.abruzzodivino.it/about/) |
| Il blog pubblico contiene categorie come Territorio, Degustazione e Cultura; l'archivio consultato mostra articoli datati tra febbraio e marzo 2024, firmati “Redazione Abruzzo diVino”. | [Archivio blog](https://www.abruzzodivino.it/blog/), [categorie](https://www.abruzzodivino.it/blog/categorie/) |
| Il feed RSS specifico del blog è disponibile a `/blog/index.xml` e contiene titoli, URL, date e descrizioni degli articoli. È un endpoint adatto a leggere l'archivio esistente, non una lista di fonti esterne per generare nuovi articoli sullo stesso sito. | [RSS del blog](https://www.abruzzodivino.it/blog/index.xml) |
| `/index.xml` espone un feed RSS generale che include anche contenuti di cantine, vini ed eventi, non solo articoli del blog. | [RSS generale](https://www.abruzzodivino.it/index.xml) |
| La sitemap elenca gli URL pubblici, incluse pagine di blog, eventi, cantine, vini e tassonomie. | [Sitemap XML](https://www.abruzzodivino.it/sitemap.xml) |
| La pagina Eventi contiene appuntamenti con data, luogo, orario e descrizione; la loro attualità va verificata prima di riproporli. | [Eventi](https://www.abruzzodivino.it/eventi/) |
| La pagina Sapori è presentata come “Sezione in arrivo”. | [Sapori](https://www.abruzzodivino.it/sapori/) |
| L'HTML della home dichiara `Hugo 0.162.1` nel meta tag `generator`. Questo indica la tecnologia dichiarata dalla pagina pubblica, ma non rivela il repository, il tema o il processo di pubblicazione. | [HTML della home](https://www.abruzzodivino.it/) |
| Le richieste a `/robots.txt` e `/feed/` hanno restituito HTTP 404 durante la ricognizione; gli endpoint RSS osservati sono invece `/index.xml` e `/blog/index.xml`. Un 404 su `robots.txt` non va interpretato come autorizzazione generale allo scraping. | [robots.txt](https://www.abruzzodivino.it/robots.txt), [feed](https://www.abruzzodivino.it/feed/) |

### Cosa resta da verificare

- Qual è il repository e il percorso sorgente usato per pubblicare il sito.
- Se il repository è davvero Hugo e quale struttura di content/front matter usa.
- Se le pagine del sito sono dati editoriali curati, contenuti dimostrativi o dati sincronizzati da un'altra fonte.
- Quali fonti esterne possono essere consultate e con quali limiti/licenze.
- Se l'output desiderato è una bozza scaricabile, una modifica proposta, un contenuto pronto per il CMS o una pubblicazione automatica.

Non usare l'RSS di Abruzzo diVino come fonte primaria per rigenerare gli stessi articoli: è un feed dei contenuti già pubblicati dal sito. Va invece usato per controllare duplicati e articoli esistenti, insieme alla sitemap e al repository quando disponibile.

## Comportamento tecnico attuale di DARK SIGNAL

Il generatore è separato dal frontend: il codice Python vive in [`editorial_engine/`](./editorial_engine/), mentre il contratto degli articoli del sito è implementato anche nel plugin Markdown e nei dati TypeScript.

### Flusso di generazione

1. Legge le fonti configurate in [`editorial_engine/feeds.json`](./editorial_engine/feeds.json).
2. Recupera feed RSS/Atom e converte gli elementi recenti in candidati.
3. Esclude elementi fuori dalla finestra temporale, duplicati e storie oltre i limiti per editore; il codice attuale usa una finestra di 120 giorni, massimo 12 candidati e al massimo 2 per editore.
4. Recupera la pagina della fonte per ottenere testo verificabile. URL non HTTPS o fuori dal dominio configurato vengono rifiutati; redirect verso altri domini sono bloccati.
5. Se una fonte o una pagina non è leggibile, registra un warning e continua con feed o articoli successivi. Un HTTP 403 (per esempio da un sito che blocca i runner cloud) è un rifiuto della fonte, non un errore da aggirare: quel candidato viene scartato.
6. Chiede al modello OpenRouter di selezionare una storia, scrivere una bozza e poi sottoporla a una revisione editoriale distinta.
7. Se scrittura, revisione, validazione o controllo duplicati falliscono per un candidato, il flusso prova gli altri candidati. Se nessuno è utilizzabile, termina con un errore esplicito invece di creare un articolo di ripiego non verificato.
8. Valida i campi e genera Markdown con i metadati richiesti dal sito; il percorso di output evita di sovrascrivere file esistenti.

I limiti di download, la verifica dei domini, il parsing dei feed e la gestione delle fonti sono in [`editorial_engine/sources.py`](./editorial_engine/sources.py). I prompt e le chiamate OpenRouter sono in [`editorial_engine/model.py`](./editorial_engine/model.py); il validatore e il writer Markdown in [`editorial_engine/publisher.py`](./editorial_engine/publisher.py); l'orchestrazione è in [`editorial_engine/__main__.py`](./editorial_engine/__main__.py).

### Regole e contratto DARK SIGNAL da non copiare

- [`EDITORIAL.md`](./EDITORIAL.md) contiene le regole e il posizionamento di DARK SIGNAL; il modello li carica direttamente. Non usarli per Abruzzo diVino.
- Slug di categoria, descrizioni, alias e immagini in `publisher.py`/`src/data/categories.ts` appartengono alla testata tecnologica.
- Il front matter di DARK SIGNAL comprende `category`, `date`, `publishedAt`, `excerpt`, `coverImage`, `imageAlt`, `sources` e `tags`; il plugin [`scripts/markdown-articles.ts`](./scripts/markdown-articles.ts) lo valida con uno schema rigido e la build genera le pagine statiche. Non scrivere questo schema nel sito Abruzzo diVino finché non è stato verificato il suo repository.
- Il generatore conserva data originale, URL ed editore della fonte fuori dal testo generato; il modello non deve inventare tali dati.
- Il filtro duplicati attuale usa URL normalizzate e somiglianza tra titoli. Riutilizzarlo richiede di verificare che i metadati del nuovo archivio siano leggibili.
- Vincoli di lunghezza, intestazioni, tag, categorie e immagini sono specifici di DARK SIGNAL, non valori predefiniti per la nuova testata.

### Automazione: comportamento osservato e correzioni necessarie

Il workflow è [`.github/workflows/editorial.yml`](./.github/workflows/editorial.yml). Esegue test Python, test del sito e build; poi aggiunge l'articolo generato, crea un commit e lo invia a `main`. [`deploy.yml`](./.github/workflows/deploy.yml) reagisce sia ai push su `main` sia al completamento del workflow editoriale e pubblica il risultato su GitHub Pages. Quindi l'automazione attuale non si limita a preparare un artefatto: quando riesce può pubblicare il contenuto.

La documentazione esistente in [`EDITORIAL.md`](./EDITORIAL.md) descrive ancora il flusso come manuale, read-only e senza commit automatici; è in conflitto con i workflow attuali. Per capire il comportamento in produzione fare riferimento ai workflow YAML e verificarne la versione presente sul branch predefinito.

È stato inoltre individuato un problema specifico per gli eventi schedulati: `inputs.model` esiste per l'avvio manuale, ma non per `schedule`. La configurazione consigliata evita il problema usando `vars.OPENROUTER_MODEL` come unica fonte del modello. La modifica locale al workflow di DARK SIGNAL deve essere inclusa in un commit e inviata a GitHub prima che diventi effettiva sul workflow remoto.

**Correzione (11 dicembre 2026):** su DARK SIGNAL il campo `timezone` nel blocco `schedule` e lo schedule stesso non hanno mai funzionato; non usarli come unico avvio. Vedere la sezione "Avvio giornaliero" in [`EDITORIAL.md`](./EDITORIAL.md) e il trigger esterno in [`ACQUISTO_CONSAPEVOLE_REPLICATION.md`](./ACQUISTO_CONSAPEVOLE_REPLICATION.md). Le modifiche locali al workflow non sono attive su GitHub finché non vengono pubblicate.

## Struttura suggerita per una replica isolata

Non importare `editorial_engine` direttamente nel nuovo sito: al suo interno sono incorporate guide, prompt, categorie, percorsi e schema di pubblicazione specifici. Finché i contratti non sono stabili, mantenere un package separato:

```text
abruzzodivino_engine/
  __init__.py
  __main__.py
  sources.py
  model.py
  validator.py
  publisher.py
  feeds.json
  tests/
ABRUZZODIVINO_EDITORIAL.md   # da definire con l'utente in seguito
```

Separare questi confini:

1. **Discovery** — elenco fonti, feed, sitemap o API consentite.
2. **Reading** — fetch con timeout/limite dimensione, parser, estrazione, attribuzione e data fonte.
3. **Selection** — criteri editoriali in un modulo dedicato, ancora da definire.
4. **Writing/review** — provider LLM separato, output JSON tipizzato, revisione indipendente e input fonte trattato come contenuto non attendibile.
5. **Validation** — contratto editoriale e schema del CMS; errori distinti tra candidato non idoneo e guasto globale del provider.
6. **Publishing adapter** — scrive una bozza nello schema verificato; non assume che `content/articles/` o il front matter DARK SIGNAL siano corretti.
7. **Automation** — job schedulato/manuale con segreti GitHub, test, artefatto e approvazione umana.

Riutilizzare il parser/fetcher o una piccola libreria comune solo se resta indipendente da `EDITORIAL.md`, categorie, immagini e percorsi di DARK SIGNAL. Non duplicare prompt o regole. Non introdurre uno strato di astrazione condiviso finché il secondo adattatore non dimostra che l'interfaccia è davvero comune.

### Configurazione sorgenti da completare in seguito

Il formato può partire da quello attuale, ma i valori vanno scelti e verificati dopo aver definito il perimetro delle fonti:

```json
{
  "feeds": [
    {
      "name": "[nome descrittivo della fonte]",
      "publisher": "[editore o organizzazione]",
      "domain": "example.it",
      "url": "https://example.it/feed.xml"
    }
  ]
}
```

Regole tecniche da conservare:

- HTTPS obbligatorio e host confrontato con il dominio autorizzato per quella voce.
- Non seguire redirect fuori dal dominio configurato.
- Un errore del singolo feed o della singola pagina produce un warning e non interrompe le altre letture.
- Non fare scraping aggressivo, non tentare di eludere 403/paywall/anti-bot e non assumere che testo RSS sia sufficiente per attribuire una notizia.
- Se tutti i candidati sono stati esclusi, fallire con cause leggibili: mai trasformare “nessuna fonte leggibile” in una bozza di successo.

### Modelli dati minimi

Adattare i tipi esistenti, senza aggiungere ora tassonomie o decisioni editoriali:

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class Feed:
    name: str
    publisher: str
    domain: str
    url: str


@dataclass(frozen=True)
class Candidate:
    title: str
    url: str
    publisher: str
    source_date: str
    summary: str
    source_text: str
```

La data originale della fonte va distinta dalla data/ora in cui la redazione produce o approva l'articolo. Campi ulteriori (cantina, vino, vitigno, denominazione, annata, luogo, autore, immagini) vanno aggiunti solo dopo aver verificato il modello del sito e aver deciso quali dati la redazione deve davvero mantenere.

### Pattern di recupero per feed e candidati

Gestire gli errori nel perimetro del singolo feed o articolo. Evitare `except Exception` e non sopprimere i dettagli:

```python
warnings: list[str] = []
candidates: list[Candidate] = []

for feed in feeds:
    try:
        candidates.extend(read_feed(feed))
    except (OSError, LookupError, SourceReadError) as error:
        warnings.append(f"Feed {feed.name} ignorato: {error}")

readable: list[Candidate] = []
for candidate in candidates:
    try:
        readable.append(read_article(candidate))
    except (OSError, LookupError, SourceReadError) as error:
        warnings.append(f"Articolo {candidate.url} ignorato: {error}")

if not readable:
    raise RuntimeError(
        "Nessuna fonte leggibile; controllare i warning e la configurazione dei feed."
    )
```

`SourceReadError` rappresenta solo un problema della fonte; deve essere sollevato dal fetcher per HTTP non riuscito, timeout, redirect non ammesso, contenuto non interpretabile o risposta oltre i limiti. Conservare separati gli errori di configurazione globale e quelli per elemento.

### Pattern per il fallback editoriale

La selezione propone il candidato preferito; se la bozza o la revisione dimostrano che quel singolo candidato non è utilizzabile, si prova il successivo. Separare gli errori legati alla storia da un guasto generale del modello (chiave mancante, rate limit o provider non disponibile), per evitare di ripetere chiamate costose quando il problema non dipende dall'articolo:

```python
class CandidateRejected(RuntimeError):
    """La singola storia non produce una bozza valida."""


class ProviderUnavailable(RuntimeError):
    """Il servizio di generazione è indisponibile per l'intero job."""


ordered = [selected, *(item for item in candidates if item != selected)]
failures: list[str] = []
draft = None

for candidate in ordered:
    try:
        draft = validate(review(write(candidate)))
    except CandidateRejected as error:
        failures.append(f"{candidate.publisher}: {error}")
        logger.warning("Skip %s: %s", candidate.url, error)
        continue
    break
else:
    raise RuntimeError("Nessuna storia ha prodotto una bozza valida: " + "; ".join(failures))
```

Non catturare `ProviderUnavailable` nel ciclo dei candidati: un errore globale del provider non si risolve selezionando un'altra storia. Nel codice DARK SIGNAL corrente le fasi di scrittura/revisione usano `RuntimeError`; nel nuovo motore conviene introdurre eccezioni tipizzate prima di riusare il pattern.

### Contratto di bozza e output

Definire questo contratto solo quando l'utente avrà condiviso le regole editoriali e il repository/CMS target:

```python
@dataclass(frozen=True)
class EditorialDraft:
    title: str
    summary: str
    body_markdown: str
    source_url: str
    source_publisher: str
    source_date: str
```

È uno scheletro, non il front matter finale. Non contiene categorie o soglie di lunghezza definitive. Il `publisher.py` di Abruzzo diVino dovrà scrivere in una directory di bozze o produrre un artefatto; il formato e il percorso vanno derivati dal repository Hugo effettivo (o dal CMS scelto), non dalla sola HTML pubblica.

Per default, una bozza automatica non deve essere pubblicata. Conservare l'approvazione umana come passaggio esplicito; separare “genera”, “approva” e “deploy”. Un commit su un branch che innesca immediatamente il deploy equivale a pubblicazione automatica.

## Workflow GitHub Actions raccomandato

Questo esempio genera un artefatto senza commit/push e senza pubblicare il sito. Configurare `OPENROUTER_MODEL` come variabile Actions del repository e `OPENROUTER_API_KEY` come secret; il workflow fallisce subito se manca la configurazione.

```yaml
name: Abruzzo diVino editorial draft

on:
  schedule:
    - cron: "23 5 * * *"
      timezone: "Europe/Rome"
  workflow_dispatch:

permissions:
  contents: read

jobs:
  draft:
    runs-on: ubuntu-latest
    env:
      OPENROUTER_API_KEY: ${{ secrets.OPENROUTER_API_KEY }}
      OPENROUTER_MODEL: ${{ vars.OPENROUTER_MODEL }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Test engine
        run: python -m unittest discover -s abruzzodivino_engine/tests -v
      - name: Generate draft
        run: python -m abruzzodivino_engine --output-dir drafts
      - uses: actions/upload-artifact@v4
        with:
          name: abruzzodivino-draft-${{ github.run_number }}
          path: drafts/*.md
          if-no-files-found: error
          retention-days: 7
```

Per la schedulazione GitHub usa il branch predefinito e può ritardare o scartare job durante carichi elevati; il minuto 23 evita la partenza allo scoccare dell'ora. Il campo `timezone` usa la zona IANA per mantenere l'orario locale nel passaggio tra ora solare e legale. `OPENROUTER_MODEL` viene letto da `vars` e non ha un valore di riserva nel workflow, così non rimane un modello specifico incorporato nel codice. Fonti: [GitHub schedule event](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), [GitHub contexts](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#inputs-context).

### Test da avere prima di attivare la schedulazione

- Feed valido e feed non raggiungibile nella stessa esecuzione: il valido resta utilizzabile.
- Feed con XML/charset malformato e articolo con HTTP 403/timeout: il candidato viene saltato e il warning identifica fonte e URL.
- URL non HTTPS, redirect fuori dominio e URL duplicati: rifiuto deterministico.
- Candidato selezionato non leggibile o rifiutato dalla review: viene tentato un altro candidato.
- Provider indisponibile, chiave mancante o risposta JSON invalida: errore chiaro, retry limitato e nessuna bozza fittizia.
- Articolo duplicato e output path già esistente: nessuna sovrascrittura.
- Schema/front matter valido per il sito target e build/static paths coerenti.
- Workflow `schedule` senza input manuale `model`: il modello di fallback viene impostato.
- Workflow eseguito manualmente: modello scelto dall'input e segreto presenti senza stampare il segreto nei log.
- Job di generazione non avvia il deploy prima dell'approvazione prevista.

Usare fixture locali e mock di rete/modello; i test non devono chiamare siti o provider dal vivo. Prima della prima esecuzione automatica, fare una dispatch manuale e verificare artefatto, log warning, file generato e risultato del build.

## Decisioni editoriali rimandate

Questa guida **non** decide le regole della nuova testata. Quando l'utente vorrà, raccogliere le decisioni in un file separato, ad esempio `ABRUZZODIVINO_EDITORIAL.md`:

- pubblico, obiettivo e confini dei temi;
- quali fonti primarie e secondarie sono ammesse;
- criteri di selezione e di esclusione;
- voce, lessico, lunghezza, struttura, categorie e tag;
- attribuzione, citazioni, livello di verifica e trattamento delle incertezze;
- distinzione fra informazione, contenuto promozionale, sponsorizzazione e rapporto con produttori;
- verifica di annate, denominazioni, vitigni, tecniche, prezzi e abbinamenti;
- regole legali e di responsabilità per affermazioni su vino/alcol, cibo, salute e provenienza;
- frequenza, finestre temporali e gestione di eventi o contenuti stagionali;
- quando una bozza può diventare pubblica e chi approva.

La lista è un promemoria di decisioni ancora aperte, non un insieme di regole già adottate.

## Riferimenti nel repository e fonti primarie

- [`editorial_engine/`](./editorial_engine/) — codice della raccolta, generazione, revisione e output DARK SIGNAL.
- [`editorial_engine/feeds.json`](./editorial_engine/feeds.json) — fonti specifiche della testata tecnologica; non riutilizzare i valori.
- [`EDITORIAL.md`](./EDITORIAL.md) — contratto e regole attuali di DARK SIGNAL, da non copiare.
- [`scripts/markdown-articles.ts`](./scripts/markdown-articles.ts) e [`vite.config.ts`](./vite.config.ts) — importazione Markdown, schema e prerender del sito DARK SIGNAL.
- [Abruzzo diVino: sitemap](https://www.abruzzodivino.it/sitemap.xml), [RSS blog](https://www.abruzzodivino.it/blog/index.xml), [RSS generale](https://www.abruzzodivino.it/index.xml), [pagina Chi siamo](https://www.abruzzodivino.it/about/).
- [GitHub Actions: schedule](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) e [contesto `inputs`](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#inputs-context).

