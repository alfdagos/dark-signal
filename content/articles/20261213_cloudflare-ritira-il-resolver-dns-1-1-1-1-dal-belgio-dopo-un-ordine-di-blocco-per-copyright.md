---
title: "Cloudflare ritira il resolver DNS 1.1.1.1 dal Belgio dopo un ordine di blocco per copyright"
subtitle: "Il servizio cesserà il 2 gennaio 2027. Cloudflare cita il rischio di sanzioni fino a 100.000 euro al giorno e la difficoltà di applicare blocchi selettivi senza modificare il resolver pubblico."
category: "infrastructure"
date: "2026-12-13"
publishedAt: "2026-12-14T00:52:49Z"
excerpt: "Cloudflare ritirerà il resolver 1.1.1.1 dal Belgio il 2 gennaio 2027 in seguito a un ordine del Tribunale commerciale di Bruxelles che impone il blocco di siti per violazione del copyright. La mossa potrebbe rendere inaccessibili anche siti legittimi e dispositivi IoT con DNS hardcodificato."
coverImage: "assets/covers/Corridoio_Server.jpeg"
imageAlt: "Immagine illustrativa di un tecnico che cammina in un corridoio di armadi di rete con fasci di cavi gialli e blu"
sources:
  - title: "Cloudflare to stop its 1.1.1.1 DNS service in Belgium on January 2"
    url: "https://www.bleepingcomputer.com/news/security/cloudflare-to-stop-its-1111-dns-service-in-belgium-on-january-2/"
    publisher: "BleepingComputer"
    date: "2026-12-13"
tags:
  - "cloudflare"
  - "dns"
  - "belgio"
  - "diritto-dautore"
  - "ordine-tribunale"
  - "ccb"
---
## Cosa è successo e chi è coinvolto

Secondo quanto riportato da BleepingComputer, Cloudflare ha annunciato il ritiro del suo resolver DNS pubblico 1.1.1.1 dal Belgio a partire dal 2 gennaio 2027. La decisione segue un ordine del Tribunale commerciale di Bruxelles, emesso inizialmente a marzo 2025 e notificato a Cloudflare ad aprile 2025, su richiesta dei titolari di diritti DAZN e The 12th Player. L’ordine impone a Cloudflare di bloccare l’accesso a siti web che violano il copyright, con una sanzione fino a 100.000 euro al giorno in caso di inadempimento. Cloudflare ha presentato appello, ma le multe dovrebbero iniziare a maturare a gennaio prima che il ricorso venga discusso. Lo stesso ordine riguarda anche Google, con il suo DNS pubblico (8.8.8.8 e 8.8.4.4), e Cisco, con OpenDNS (208.67.222.222 e 208.67.220.220).

## Perché Cloudflare interrompe il servizio

Cloudflare ha contestato il mandato per oltre un anno, producendo perizie e altre prove per sostenere di non dover riprogettare un resolver DNS pubblico come 1.1.1.1 per finalità di blocco dei contenuti, secondo quanto dichiarato dall’azienda. L’azienda afferma di aver anche tentato di contattare direttamente i titolari dei diritti per sospendere le sanzioni in attesa del giudizio. Cloudflare presenta il ritiro del servizio dal Belgio come l’unica opzione praticabile per evitare le sanzioni mentre il procedimento legale continua. Il provider no profit Quad9, citato nello stesso articolo, ha sostenuto che il blocco DNS specifico per Paese sia tecnicamente non realizzabile e incompatibile con la tutela della privacy degli utenti; Quad9 ha ritirato i propri servizi dalla Francia il 24 novembre dopo un ordine del tribunale sul blocco di domini legati alla pirateria sportiva.

## Conseguenze documentate per utenti e infrastrutture

Cloudflare avverte che la rimozione del resolver impedirà agli utenti in Belgio di accedere a siti legittimi e non coperti da violazione del copyright, potenzialmente inclusi agenzie governative, ospedali, università, banche, operatori ferroviari, energetici e istituzioni dell’Unione europea. L’azienda segnala inoltre che dispositivi IoT come router, termostati e sensori con impostazioni DNS hardcodificate potrebbero diventare inutilizzabili dopo il 2 gennaio, a meno che i produttori non rilascino aggiornamenti di configurazione in tempo. Gli utenti al di fuori del Belgio potrebbero subire disagi a causa di geolocazione IP imprecisa. Cloudflare ha informato il Centro per la Sicurezza Informatica del Belgio (CCB) per aiutare ad avvisare gli utenti interessati.

## Contesto e precedenti

Cloudflare ha già contrastato e vinto decisioni simili in Germania, Francia e Portogallo.

## Cosa non è chiaro dalla fonte

L’articolo di BleepingComputer non quantifica quanti utenti in Belgio utilizzano 1.1.1.1, non elenca i siti specifici oggetto dell’ordine di blocco e non indica quanti dispositivi IoT potrebbero essere colpiti. Non specifica se Google o Cisco intenderanno a loro volta ritirare i resolver dal Belgio, né riporta la risposta del CCB o le misure concrete che l’autorità belga intende adottare. Non è inoltre documentato se le sanzioni siano già state applicate in qualche misura prima di gennaio o se l’impatto sulla geolocazione IP si verificherà effettivamente per utenti esteri.
