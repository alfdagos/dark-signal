---
title: "CISA ordina alle agenzie federali di mitigare una falla Exchange sfruttata attivamente entro giovedì"
subtitle: "L'agenzia statunitense per la sicurezza informatica ha aggiunto CVE-2026-145693 al catalogo delle vulnerabilità sfruttate in natura, imponendo alle agenzie civili federali di proteggere i server entro il 10 dicembre."
category: "breach"
date: "2026-12-08"
publishedAt: "2026-12-08T13:49:23Z"
excerpt: "CISA ha ordinato alle agenzie federali statunitensi di mitigare entro il 10 dicembre una falla di Microsoft Exchange attivamente sfruttata, aggiungendola al catalogo delle vulnerabilità note. La patch ufficiale non è ancora disponibile."
coverImage: "assets/hardware.jpg"
imageAlt: "Immagine illustrativa di circuiti e componenti di un server"
sources:
  - title: "CISA orders feds to mitigate exploited Exchange flaw by Thursday"
    url: "https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/"
    publisher: "BleepingComputer"
    date: "2026-12-08"
tags:
  - "Exchange"
  - "CISA"
  - "vulnerabilità"
  - "XSS"
  - "governo USA"
  - "sicurezza informatica"
---
## Cosa è successo

Lunedì, l'Agenzia per la sicurezza informatica e le infrastrutture degli Stati Uniti (CISA) ha ordinato alle agenzie del ramo esecutivo civile federale di mettere in sicurezza i server Microsoft Exchange entro giovedì 10 dicembre 2026. L'ordine riguarda la vulnerabilità CVE-2026-145693, descritta da Microsoft come un difetto di spoofing attualmente sfruttato negli attacchi. La notizia è stata riportata da BleepingComputer.

## La vulnerabilità e come viene sfruttata

Secondo quanto riportato da BleepingComputer citando Microsoft, CVE-2026-145693 colpisce Exchange Server Subscription Edition e versioni precedenti, inclusi Exchange 2016 e 2019. Queste ultime versioni non sono più supportate e non riceveranno aggiornamenti di sicurezza. Microsoft non ha ancora rilasciato una patch dedicata.

L'attacco avviene tramite un'email appositamente predisposta. Se il destinatario apre il messaggio in Outlook Web Access e si verificano determinate condizioni di interazione, può essere eseguito JavaScript arbitrario nel contesto del browser. Microsoft ha confermato che lo sfruttamento è già stato rilevato. La società ha paragonato la mitigazione d'emergenza a quella già usata per CVE-2026-42897, un'altra vulnerabilità XSS sfruttata come zero-day e corretta a giugno.

## Cosa impone l'ordine di CISA

CISA ha inserito CVE-2026-145693 nel suo Known Exploited Vulnerabilities (KEV) Catalog e ha imposto alle agenzie FCEB di proteggere i propri server entro il 10 dicembre, in base alla Binding Operational Directive (BOD) 26-04. La direttiva vincolante si applica solo alle agenzie federali civili, mentre per il settore privato resta una raccomandazione: questo crea un'asimmetria tra obbligo pubblico e invito volontario alle aziende.

Per i server Exchange SE, la mitigazione viene applicata automaticamente tramite l'Exchange Emergency Mitigation Service (EEMS). Gli amministratori di ambienti isolati o che non possono usare EEMS possono applicarla manualmente con lo strumento EOMT tramite Exchange Management Shell. Microsoft avverte che si tratta di una mitigazione d'emergenza, non di un aggiornamento permanente, e che non protegge le sessioni OWA aperte tramite Internet Explorer o Edge in modalità Internet Explorer, poiché quei browser non supportano i criteri di sicurezza dei contenuti (CSP) usati dalla mitigazione.

## Limiti e incertezze

La fonte non quantifica quante agenzie o organizzazioni siano state colpite, non identifica gli attori dietro lo sfruttamento e non specifica dettagli oltre al numero complessivo citato da CISA: 21 vulnerabilità Exchange sfruttate in natura negli ultimi cinque anni, 14 delle quali legate anche a gruppi ransomware. Non è inoltre chiarito se lo strumento EOMT sia applicabile alle versioni di Exchange non più supportate.

## Cosa la fonte non documenta

BleepingComputer non riporta dichiarazioni indipendenti di esperti di sicurezza, non documenta reazioni del settore privato e non fornisce indicazioni sugli impatti per gli utenti finali al di fuori delle agenzie federali. Nel materiale fornito non sono disponibili dettagli tecnici sulla natura esatta delle "condizioni di interazione" necessarie per l'exploit.
