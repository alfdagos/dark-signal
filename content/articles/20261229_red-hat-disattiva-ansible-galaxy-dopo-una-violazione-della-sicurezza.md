---
title: "Red Hat disattiva Ansible Galaxy dopo una violazione della sicurezza"
subtitle: "Attaccanti hanno sfruttato uno zero-day nell'import worker il 7 dicembre, esponendo token GitHub, credenziali AWS e chiavi di produzione. La piattaforma resta offline mentre proseguono le indagini."
category: "breach"
date: "2026-12-29"
publishedAt: "2026-12-29T12:51:38Z"
excerpt: "Red Hat ha portato offline il registro pubblico Ansible Galaxy dopo una violazione segnalata da Lava. Gli attaccanti hanno sfruttato una vulnerabilità zero-day il 7 dicembre, compromettendo credenziali amministrative, token GitHub e chiavi cloud."
coverImage: "assets/hardware.jpg"
imageAlt: "Immagine illustrativa di circuiti e componenti di un server"
sources:
  - title: "Red Hat takes Ansible Galaxy offline following security breach"
    url: "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
    publisher: "BleepingComputer"
    date: "2026-12-29"
tags:
  - "ansible-galaxy"
  - "red-hat"
  - "zero-day"
  - "sicurezza"
  - "breach"
---
## Cosa è successo
Red Hat ha portato offline il registro pubblico Ansible Galaxy mentre indaga su una violazione della sicurezza segnalata dall'azienda Lava nel fine settimana. Secondo quanto riportato da BleepingComputer, gli attaccanti hanno sfruttato una vulnerabilità zero-day nel modulo di importazione di Galaxy il 7 dicembre per compromettere l'infrastruttura di produzione. La piattaforma, hub comunitario con centinaia di milioni di download mensili per l'automazione Ansible, è offline dal 26 dicembre.

Red Hat ha attivato le procedure di risposta agli incidenti: il sito è stato messo offline, le credenziali sono state ruotate e tutte le sessioni di Galaxy sono state invalidate. L'azienda non ha ancora comunicato l'entità completa dell'impatto.

## Dati esposti e conseguenze per gli utenti
Secondo i ricercatori di Lava, gli attaccanti hanno caricato sei raccolte con nomi ispirati a proof-of-concept entro 16 minuti dalla violazione iniziale e hanno sottratto le credenziali amministrative di Galaxy. Il codice malevolo ha preso di mira le credenziali cloud e di cluster, il database, i token OAuth di GitHub degli utenti, la chiave di accesso AWS di Galaxy e le credenziali degli amministratori.

I log esposti includono, stando a Lava, 31 token API di Galaxy, 62 token GitHub di utenti, la password del database di produzione, una coppia di chiavi di accesso AWS, il segreto client dell'applicazione GitHub OAuth di Galaxy, la chiave segreta Django di Galaxy, la password di Redis e gli hash delle password di quattro amministratori. Il database contava 38.215 account utente, 6.686 token API e 20.432 account GitHub collegati. Poiché Galaxy richiedeva a GitHub il permesso di leggere indirizzi email e appartenenza a organizzazioni, i token potrebbero consentire l'accesso a entrambi.

Lava ritiene probabile l'uso di strumenti di intelligenza artificiale durante l'attacco, data la velocità dell'operazione e la pubblicazione quasi immediata di versioni corrette dopo il fallimento del codice. Si tratta di un'ipotesi degli analisti, non di un fatto accertato.

## Cosa resta da chiarire
La fonte non specifica se siano stati rilevati accessi non autorizzati ai sistemi collegati tramite i token compromessi, né quantifica quante organizzazioni o progetti possano essere stati colpiti a valle. Non è inoltre chiaro se le raccolte caricate dagli attaccanti siano state scaricate da altri utenti prima della rimozione. Red Hat non ha ancora pubblicato un'analisi forense completa né una stima dei danni.

## Raccomandazioni
Lava consiglia agli utenti di verificare l'integrità delle raccolte scaricate confrontandole con copie di build precedenti o validando le firme del manifesto con una chiave di firma attendibile. Chi ha effettuato l'accesso a Galaxy con GitHub dovrebbe ruotare i token API di Galaxy e revocare l'applicazione "Ansible Galaxy" dalle impostazioni di GitHub. L'azienda suggerisce anche di controllare i flussi CI/CD, i repository interni e gli specchi di terze parti per segni di compromissione.
