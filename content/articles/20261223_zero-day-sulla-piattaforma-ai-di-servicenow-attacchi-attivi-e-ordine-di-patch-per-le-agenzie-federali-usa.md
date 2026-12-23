---
title: "Zero-day sulla piattaforma AI di ServiceNow: attacchi attivi e ordine di patch per le agenzie federali USA"
subtitle: "Una falla di sandbox escape non autenticata consente l'esecuzione di codice arbitrario. CISA ha inserito la vulnerabilità nel catalogo delle minacce attivamente sfruttate."
category: "breach"
date: "2026-12-23"
publishedAt: "2026-12-23T11:42:09Z"
excerpt: "ServiceNow ha avvisato i clienti di una vulnerabilità zero-day nella sua AI Platform già sfruttata in attacchi attivi. CISA ha ordinato alle agenzie federali statunitensi di applicare le patch entro venerdì."
coverImage: "assets/covers/Analista_Notturno.jpeg"
imageAlt: "Immagine illustrativa di un analista che di notte lavora davanti a più monitor con documenti, mappe satellitari e appunti"
sources:
  - title: "ServiceNow warns of AI Platform zero-day exploited in attacks"
    url: "https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/"
    publisher: "BleepingComputer"
    date: "2026-12-23"
tags:
  - "servicenow"
  - "zero-day"
  - "cisa"
  - "vulnerabilità"
  - "cloud"
  - "sicurezza"
---
## Che cosa è successo

Il 23 dicembre 2026, BleepingComputer ha riportato che ServiceNow ha avvisato i clienti di applicare le patch per una vulnerabilità zero-day di gravità critica nella sua AI Platform, sfruttata da attori delle minacce in attacchi attivi. La falla, identificata come CVE-2026-138442, è un errore di sandbox escape che potrebbe consentire a attaccanti non autenticati di aggirare le restrizioni sugli script ed eseguire codice arbitrario sulle istanze non aggiornate.

Secondo quanto riportato dalla testata, ServiceNow ha distribuito l'aggiornamento alle istanze hosted e lo ha fornito a partner e clienti self-hosted. L'azienda ha dichiarato di aver rilevato uno sfruttamento limitato della vulnerabilità prima della correzione e di aver notificato direttamente i clienti identificati come colpiti.

## L'intervento di CISA e cosa comporta

Il martedì precedente alla notizia, l'agenzia statunitense per la sicurezza informatica CISA ha inserito CVE-2026-138442 nel proprio catalogo di vulnerabilità attivamente sfruttate e ha ordinato alle agenzie federali di mettere in sicurezza i propri sistemi entro venerdì. CISA ha inoltre chiesto ai difensori di rete del settore privato di dare priorità alla correzione della falla per proteggere le reti delle proprie organizzazioni da attacchi in corso.

L'ordine di CISA vincola direttamente le agenzie del governo federale statunitense (FCEB), mentre per le altre organizzazioni si tratta di una raccomandazione. In concreto, le agenzie federali devono applicare gli aggiornamenti o le misure di mitigazione entro la scadenza indicata; le aziende e gli enti non statunitensi non sono soggetti all'obbligo, ma la vulnerabilità riguarda una piattaforma usata da oltre centomila applicazioni AI aziendali presso l'85% delle aziende Fortune 500.

## Precedenti e ciò che la fonte non chiarisce

Non è il primo caso di falla di ServiceNow sfruttata in attacchi. Due anni fa, attori delle minacce hanno violato aziende private e agenzie governative concatenando tre vulnerabilità di ServiceNow (CVE-2024-4879, CVE-2024-5178 e CVE-2024-5217) con exploit pubblicamente disponibili per furti di dati. Più recentemente, a luglio, un'altra vulnerabilità critica della stessa piattaforma AI (CVE-2026-6875) è stata sfruttata per ottenere esecuzione remota di codice su apparecchi vulnerabili.

La fonte non specifica quanti clienti siano stati colpiti, non identifica gli attori dietro lo sfruttamento attivo e non documenta se gli attacchi siano ancora in corso dopo il rilascio delle patch. Non riporta inoltre dettagli tecnici oltre al bypass della sandbox, né chiarisce con precisione la tempistica dell'avviso di sicurezza pubblicato la settimana scorsa. Le informazioni provengono da un articolo di BleepingComputer che riporta dichiarazioni di ServiceNow e CISA; non costituiscono una verifica indipendente di DARK SIGNAL.
