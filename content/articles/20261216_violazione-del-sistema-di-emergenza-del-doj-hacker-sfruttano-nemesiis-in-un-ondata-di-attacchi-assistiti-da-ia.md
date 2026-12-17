---
title: "Violazione del sistema di emergenza del DOJ: hacker sfruttano NemesIIS in un'ondata di attacchi assistiti da IA"
subtitle: "Il Dipartimento di Giustizia USA conferma l'incidente sul sistema di notifica di emergenza. La vulnerabilità CVE-2026-142748 è stata sfruttata in una campagna che ha colpito decine di enti governativi e migliaia di server."
category: "breach"
date: "2026-12-16"
publishedAt: "2026-12-17T11:11:00Z"
excerpt: "Il Dipartimento di Giustizia degli Stati Uniti ha confermato una violazione del suo sistema di comunicazione di emergenza, compromesso tramite la vulnerabilità NemesIIS. L'incidente fa parte di un'ondata più ampia di attacchi informatici assistiti da intelligenza artificiale contro enti governativi"
coverImage: "assets/covers/Laboratorio_Hacker.jpeg"
imageAlt: "Immagine illustrativa di un gruppo di persone che saldano circuiti e lavorano con portatili in un laboratorio hacker autogestito"
sources:
  - title: "US Justice Department confirms cyberattack amid AI hacking wave"
    url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
    publisher: "BleepingComputer"
    date: "2026-12-16"
tags:
  - "Stati Uniti"
  - "Dipartimento di Giustizia"
  - "NemesIIS"
  - "ARTEX"
  - "violazione di dati"
  - "sicurezza informatica"
---
## Cosa è successo

Il Dipartimento di Giustizia degli Stati Uniti (DOJ) sta indagando su una violazione di dati dopo che hacker hanno compromesso il suo sistema di comunicazione di emergenza. L'attacco ha sfruttato NemesIIS, tracciata come CVE-2026-142748, una vulnerabilità critica di esecuzione di codice da remoto in ASP.NET classico su server Microsoft IIS. Secondo quanto riportato da BleepingComputer, il difetto consente a un attaccante non autenticato di eseguire codice sul server vulnerabile inviando una singola richiesta HTTP dannosa. Microsoft ha rilasciato una patch l'8 dicembre, ma da allora gli attori minacciosi hanno sfruttato la vulnerabilità in attacchi diffusi.

La violazione è stata scoperta dai ricercatori di Gambit Security, una società di sicurezza informatica, dopo che gli attaccanti hanno esposto per errore i log di ARTEX, un framework di penetration testing basato su intelligenza artificiale. BleepingComputer riporta che la notizia è stata pubblicata per prima da Forbes e cita una fonte vicina all'incidente secondo cui esistono prove che gli hacker abbiano sottratto dati relativi al personale delle forze dell'ordine federali.

Il sistema compromesso serviva a notificare il personale del Dipartimento di Giustizia in caso di emergenza. Secondo i log degli attaccanti citati dalla testata, gli intrusi hanno acceduto a database che si ritiene contengano numeri di telefono e comunicazioni testuali di dipendenti governativi. Gambit Security avrebbe notificato il DOJ la settimana scorsa e il sistema interessato è stato messo offline.

In una dichiarazione a Reuters, un portavoce del DOJ ha confermato che l'incidente ha coinvolto un sistema legacy già in fase di dismissione, che è stato disattivato. Il portavoce ha aggiunto che l'indagine è in corso e che al momento non si segnalano interruzioni significative dei servizi.

## L'ondata di attacchi più ampia

L'incidente al DOJ non è isolato. BleepingComputer riporta che, nelle ultime due settimane, numerosi enti governativi statunitensi sono stati oggetto di attacchi informatici assistiti da intelligenza artificiale.

Secondo un rapporto di SOCRadar citato dalla testata, i log degli attaccanti esposti online documentano lo sfruttamento di NemesIIS in 96 organizzazioni, prevalentemente enti governativi federali, statali e locali statunitensi. I log indicano il deployment di 150 webshell su 92 server in 78 organizzazioni, con gli attaccanti che hanno ottenuto privilegi di sistema su 38 host. SOCRadar ha trovato prove dell'uso di un framework offensivo basato su intelligenza artificiale in questi attacchi, ma ha anche documentato altri attaccanti che usavano ARTEX per sfruttare la stessa vulnerabilità.

Il 12 dicembre, la società di rilevamento e risposta gestita Huntress ha riportato che gli attacchi che sfruttano NemesIIS hanno colpito almeno 3.395 server in 3.066 organizzazioni. Infrawatch ha riferito che un attore minacciato ritenuto utilizzatore di ARTEX ha compromesso 81 server governativi statunitensi in meno di 13 ore. Lunedì, Reuters ha identificato circa 80 entità governative statunitensi come vittime, tra cui NASA, il Dipartimento dell'Energia, il National Park Service e l'U.S. Patent and Trademark Office.

Il governatore del Maryland Wes Moore ha dichiarato lo stato di emergenza venerdì dopo che un attacco informatico ha messo offline il portale statale per l'assicurazione contro la disoccupazione, descrivendo una campagna coordinata basata su intelligenza artificiale che ha preso di mira i sistemi di disoccupazione in almeno 17 stati. La scorsa settimana sono stati inoltre riportati un attacco allo U.S. Cyber Command e un targeting della catena di fornitura software del Pentagono.

## Cosa non è chiaro

La fonte non specifica quanti dipendenti del DOJ siano stati effettivamente colpiti dalla sottrazione di dati, né quanti record siano stati copiati. Non è chiaro se i database contengano effettivamente le comunicazioni testuali e i numeri di telefono menzionati, poiché la testata riporta che si tratta di database "creduti" contenere tali informazioni. Non sono noti gli autori dell'attacco, il loro eventuale legame con stati o gruppi criminali, né se i dati sottratti siano stati diffusi o utilizzati. La fonte non quantifica inoltre l'impatto complessivo dell'ondata di attacchi sui servizi pubblici oltre ai casi citati, e non distingue con certezza quali intrusioni siano state effettuate in modo autonomo da agenti di intelligenza artificiale e quali con intervento umano.
