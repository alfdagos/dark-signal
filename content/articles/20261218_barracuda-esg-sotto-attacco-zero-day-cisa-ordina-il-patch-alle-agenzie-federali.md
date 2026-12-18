---
title: "Barracuda ESG sotto attacco zero-day: CISA ordina il patch alle agenzie federali"
subtitle: "Una vulnerabilità di command injection nell'interfaccia web dell'Email Security Gateway consente l'accesso root. Barracuda rilascia patch per le versioni supportate, ma non per il firmware 9.1.x e precedenti."
category: "breach"
date: "2026-12-18"
publishedAt: "2026-12-18T11:44:30Z"
excerpt: "Barracuda ha corretto CVE-2026-151754, sfruttata in attacchi reali contro appliance Email Security Gateway. CISA ha imposto alle agenzie federali di aggiornare entro domenica."
coverImage: "assets/covers/Sportello_Pubblico.jpeg"
imageAlt: "Immagine illustrativa di uno sportello di un ufficio pubblico con impiegati dietro ai vetri e cittadini in attesa seduti"
sources:
  - title: "New Barracuda ESG vulnerability exploited in zero-day attacks"
    url: "https://www.bleepingcomputer.com/news/security/barracuda-patches-security-gateway-zero-day-exploited-in-attacks/"
    publisher: "BleepingComputer"
    date: "2026-12-18"
tags:
  - "barracuda"
  - "cve-2026-151754"
  - "cisa"
  - "zero-day"
  - "email-security-gateway"
---
## Cosa è successo

Il 18 dicembre 2026 Barracuda Networks ha rilasciato aggiornamenti di sicurezza per una vulnerabilità dell'Email Security Gateway (ESG), tracciata come CVE-2026-151754. Secondo il resoconto di BleepingComputer, la falla è stata segnalata da Mandiant e consente a un attore non privilegiato di iniettare comandi del sistema operativo con i privilegi del worker web dell'ESG. Il vettore è un endpoint web collegato ai log di posta che non richiede autenticazione.

L'attacco è di bassa complessità: chiunque possa raggiungere l'interfaccia web dell'appliance può inserire contenuti artefatti nei file di log e poi attivare il componente vulnerabile, provocando l'esecuzione di comandi arbitrari. Barracuda ha confermato che exploit per CVE-2026-151754 sono già stati usati contro appliance non aggiornate.

## Conseguenze documentate

In caso di sfruttamento riuscito, l'attaccante può ottenere accesso root al dispositivo, installare malware persistente e cancellare voci di log per nascondere le proprie tracce. Barracuda ha osservato attività di sfruttamento su un numero limitato di appliance ESG, senza specificare quante né quali organizzazioni siano coinvolte.

La patch BNSF-40690 è stata distribuita automaticamente ai dispositivi con aggiornamento automatico attivo. Barracuda invita gli amministratori a installarla manualmente sui sistemi ancora sprovvisti. Le versioni 9.1.x e precedenti non riceveranno correzioni: l'unica indicazione è l'aggiornamento al firmware 9.4.0.033. In attesa dell'aggiornamento, l'azienda consiglia di limitare l'accesso all'interfaccia web a reti di fiducia e di applicare controlli di accesso di rete.

## Ordine di CISA e precedenti

Giovedì, l'agenzia statunitense CISA ha inserito la vulnerabilità nel catalogo di quelle attivamente sfruttate e ha ordinato alle agenzie federali di applicare la patch entro domenica. Per le agenzie coinvolte, questo significa che i sistemi devono essere aggiornati entro una scadenza fissata; per gli altri utenti, la raccomandazione è di verificare il firmware e controllare segni di compromissione, come file inaspettati, attività pianificate insolite o interruzioni inspiegabili nei log.

Barracuda ha ricordato che la patch impedisce nuovi sfruttamenti ma non rimuove file o modifiche di configurazione già effettuati da un eventuale attaccante. L'azienda sta contattando i clienti i cui dispositivi mostrano segni di compromesso.

Non è la prima volta che l'ESG di Barracuda è bersaglio di attacchi zero-day. Tre anni fa, due vulnerabilità (CVE-2023-7102 e CVE-2023-2868) furono sfruttate dal gruppo UNC4841 in operazioni di ciber-spionaggio; quasi un terzo dei sistemi violati in quella campagna apparteneva ad agenzie governative. A novembre 2026, attaccanti hanno iniziato a sfruttare altre due vulnerabilità ESG già corrette (CVE-2026-116606 e CVE-2026-111560) per eseguire comandi con privilegi di root.

## Cosa non è chiaro dalla fonte

BleepingComputer non riporta l'identità degli attori dietro lo sfruttamento attuale di CVE-2026-151754, né stabilisce un collegamento diretto con le campagne precedenti attribuite a UNC4841. Non sono quantificati il numero esatto di appliance compromesse, i settori coinvolti o le aree geografiche interessate. La fonte non specifica inoltre da quanto tempo gli attacchi siano in corso prima della pubblicazione della patch.
