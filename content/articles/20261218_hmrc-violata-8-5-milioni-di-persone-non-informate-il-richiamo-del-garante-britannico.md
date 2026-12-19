---
title: "HMRC violata, 8,5 milioni di persone non informate: il richiamo del garante britannico"
subtitle: "L'agenzia fiscale britannica sapeva della vulnerabilità Oracle WebLogic da marzo 2023 e non l'ha corretta. Gli attaccanti hanno rubato nomi e indirizzi, ma HMRC non ha avvisato gli interessati."
category: "breach"
date: "2026-12-18"
publishedAt: "2026-12-19T11:07:22Z"
excerpt: "L'ICO ha richiamato HMRC per non aver corretto una vulnerabilità nota di Oracle WebLogic. Gli attaccanti hanno sottratto i dati di 8,5 milioni di persone, che non sono state informate della violazione."
coverImage: "assets/hardware.jpg"
imageAlt: "Immagine illustrativa di circuiti e componenti di un server"
sources:
  - title: "British tax agency was hacked and never told 8.5 million people their data was stolen"
    url: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
    publisher: "The Record"
    date: "2026-12-18"
tags:
  - "breach"
  - "regno unito"
  - "ico"
  - "hmrc"
  - "vulnerabilità"
  - "protezione dei dati"
---
## Cosa è successo

L'agenzia fiscale britannica HMRC è stata violata attraverso una vulnerabilità nota del server Oracle WebLogic, identificata come CVE-2017-10271. Secondo il resoconto di The Record, basato sul richiamo formale dell'Information Commissioner's Office (ICO), HMRC era stata informata del difetto da un terzo nel marzo 2023. La sua stessa policy imponeva di applicare le correzioni ad alto rischio entro 30 giorni, mentre lo standard britannico Cyber Essentials, definito dal regolatore come requisito minimo, le fissa a 14 giorni. HMRC decise di non intervenire perché intendeva migrare presto fuori dal data center che ospitava il server vulnerabile. La migrazione slittò.

Più tardi nello stesso anno, attaccanti sfruttarono la falla per entrare nei sistemi dell'agenzia. Secondo il richiamo dell'ICO, rimasero attivi nelle reti di HMRC almeno fino al 25 ottobre 2023 ed hanno estratto dati in più occasioni. L'intrusione non fu rilevata dall'agenzia. Solo a gennaio 2024, tre mesi dopo l'ultima attività registrata degli attaccanti, il National Cyber Security Centre (NCSC) avvisò HMRC della violazione.

I dati sottratti provengono dai registri dei call center di HMRC e includono nomi, indirizzi e date e orari dei contatti di 8,5 milioni di persone. A oggi, secondo The Record, HMRC non ha ancora informato gli interessati che i loro dati erano stati compromessi.

## Cosa dicono le autorità e l'agenzia

L'ICO ha richiamato HMRC per la mancata correzione della vulnerabilità e ha concluso che la violazione si sarebbe potuta evitare. Il regolatore ha anche stabilito che HMRC ha violato la legislazione britannica sulla protezione dei dati dalla sua entrata in vigore, nel 2018, fino al 2024. L'ICO non ha ritenuto che HMRC fosse obbligata a notificare gli interessati, ma ha riconosciuto che, senza notifica, le persone potrebbero non essere state in grado di attribuire correttamente eventuali danni alla violazione. Ha aggiunto che l'assenza di reclami non dimostra l'assenza di danno.

HMRC ha accettato le conclusioni dell'ICO per intero, secondo quanto dichiarato dal Permanent Secretary John-Paul Marks. L'agenzia afferma che non sono stati acceduti account dei clienti e che non ha trovato prove di perdite finanziarie per i contribuenti. HMRC comunica di aver risolto i problemi identificati, rafforzato controlli e monitoraggio, e di stare sostituendo le tecnologie più vecchie. L'agenzia prevede di chiudere i restanti data center legacy entro la fine del 2028.

HMRC ha anche dichiarato che non contatterà ora gli 8,5 milioni di persone coinvolte, ritenendo che nomi e indirizzi presentino un basso rischio di danno e che gli interessati non abbiano azioni specifiche da compiere. Ha invitato alla prudenza verso chiamate, email e messaggi inaspettati che si spacciano per HMRC.

## Cosa non è documentato

Il richiamo dell'ICO e l'articolo di The Record non identificano gli attaccanti né spiegano come il NCSC sia venuto a conoscenza dell'intrusione. HMRC ha rifiutato di dire chi fosse responsabile o se l'attacco facesse parte di una campagna più ampia, sostenendo di non discutere dettagli operativi per evitare di fornire informazioni agli attori malintenzionati. L'agenzia non ha detto chi abbia approvato la decisione di non applicare la patch, limitandosi ad affermare che HMRC stessa è responsabile. Non è chiaro se nei restanti data center legacy siano ancora in esecuzione sistemi con vulnerabilità note non corrette: HMRC non lo ha rivelato, citando motivi di sicurezza. Infine, il materiale non quantifica quante persone abbiano effettivamente subito tentativi di phishing o abbiano visto i propri dati venduti sul mercato nero, pur menzionando questi rischi nel rapporto interno di HMRC sulla violazione.
