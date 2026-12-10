---
title: "Cloudflare ritira 1.1.1.1 dal Belgio per evitare l’ordine di blocco DNS"
subtitle: "Dal 2 gennaio 2027 il resolver pubblico non risponderà più alle richieste da IP belgi. La decisione segue un’ordinanza del Tribunale commerciale di Bruxelles e una sanzione di 100.000 euro al giorno."
category: "infrastructure"
date: "2026-12-10"
publishedAt: "2026-12-10T15:27:46Z"
excerpt: "Cloudflare spegne il suo resolver DNS gratuito in Belgio dopo un ordine del tribunale che impone il blocco di siti accusati di violazione del copyright. Il servizio è usato anche da ospedali, banche e istituzioni europee."
coverImage: "assets/datacenter.jpg"
imageAlt: "Immagine illustrativa di un centro di elaborazione dati"
sources:
  - title: "Cloudflare pulls its free 1.1.1.1 DNS resolver out of Belgium: “We are genuinely sad”"
    url: "https://cybernews.com/privacy/cloudflare-removes-1111-dns-resolver-from-belgium/"
    publisher: "Cybernews"
    date: "2026-12-10"
tags:
  - "dns"
  - "belgio"
  - "cloudflare"
  - "blocco siti"
  - "tribunale commerciale"
  - "infrastruttura internet"
---
## Cosa è successo e perché

Cloudflare ha annunciato che, a partire dal 2 gennaio 2027, il resolver DNS pubblico e gratuito 1.1.1.1 smetterà di rispondere alle richieste provenienti da indirizzi IP geolocalizzati in Belgio. La decisione è legata a un’ordinanza del Tribunale commerciale di Bruxelles che ordina a Cloudflare, Google e Cisco di bloccare l’accesso a siti web accusati di violazione del copyright attraverso i rispettivi resolver DNS pubblici. Il procedimento civile è stato avviato dai detentori di diritti sportivi DAZN e The 12th Player. La sanzione prevista per l’inadempimento è di 100.000 euro al giorno.

Cloudflare ha presentato appello contro la decisione e afferma di continuare a opporsi agli sforzi di blocco. Secondo quanto riportato da Cybernews, l’azienda sostiene che bloccare siti attraverso 1.1.1.1 richiederebbe modifiche fondamentali al servizio, definite “non realizzabili e profondamente problematiche”, e che il ritiro dal Belgio è l’unica soluzione praticabile per evitare le sanzioni. Queste sono dichiarazioni dell’azienda e non sono state verificate indipendentemente.

## Chi sarà colpito e cosa cambia concretamente

Un resolver DNS traduce i nomi di dominio in indirizzi IP, permettendo ai browser di raggiungere i siti web. Molti utenti scelgono 1.1.1.1 come alternativa al resolver del proprio operatore telefonico per ottenere maggiore privacy, tempi di risposta più rapidi o per evitare filtri e censure. Dal 2 gennaio 2027, chi in Belgio continua a usare 1.1.1.1 non potrà più accedere a siti web e applicazioni tramite quel servizio e dovrà configurare un resolver diverso.

Cloudflare indica che il resolver è utilizzato da utenti privati, enti pubblici, ospedali, università, operatori ferroviari ed energetici, banche e istituzioni dell’Unione europea. La testata non specifica quanti di questi soggetti si affidino effettivamente a 1.1.1.1 né quanti utenti belgi siano coinvolti. L’interruzione potrebbe riguardare anche utenti nel nord della Francia e nel sud dei Paesi Bassi, perché la geolocalizzazione degli indirizzi IP non è perfettamente accurata.

Per confronto, il resolver Quad9 ha recentemente interrotto il servizio in Francia dopo che un tribunale francese ha dato ragione all’emittente beIN, che chiedeva il blocco di siti accusati di trasmettere illegalmente eventi sportivi. Google, invece, blocca già alcuni siti attraverso il proprio resolver 8.8.8.8 in Belgio, Francia, India, Italia e Portogallo. Queste informazioni provengono dall’articolo di Cybernews.

## Cosa la fonte non chiarisce

L’articolo non riporta il testo integrale dell’ordinanza del Tribunale commerciale di Bruxelles, non elenca i siti oggetto dell’ordine di blocco e non specifica se il provvedimento sia già esecutivo o in quale fase si trovi l’appello di Cloudflare. Non sono forniti dati sul numero di utenti belgi che utilizzano 1.1.1.1, né è documentato se il blocco DNS avrà un effetto misurabile sulla pirateria sportiva. Alcuni commentatori su Hacker News hanno espresso opinioni negative sul precedente creato dal blocco DNS, definendolo un rischio per la censura più ampia di internet; si tratta di reazioni della community e non di verifiche indipendenti.
