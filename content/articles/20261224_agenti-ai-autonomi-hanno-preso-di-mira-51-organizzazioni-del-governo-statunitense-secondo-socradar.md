---
title: "Agenti AI autonomi hanno preso di mira 51 organizzazioni del governo statunitense, secondo SOCRadar"
subtitle: "Ricercatori di SOCRadar hanno trovato server esposti con trascrizioni di agenti, script e dati rubati. Gli operatori sceglievano i bersagli, gli agenti eseguivano scansioni e sfruttamento."
category: "breach"
date: "2026-12-24"
publishedAt: "2026-12-25T11:42:19Z"
excerpt: "Cinque campagne di intrusione hanno coinvolto agenti di intelligenza artificiale contro enti governativi USA e fornitori della difesa. I server esposti contenevano trascrizioni, script e dati sottratti."
coverImage: "assets/covers/Laboratorio_Hacker.jpeg"
imageAlt: "Immagine illustrativa di un gruppo di persone che saldano circuiti e lavorano con portatili in un laboratorio hacker autogestito"
sources:
  - title: "Exposed servers reveal how AI agents are going after the US government"
    url: "https://cyberscoop.com/exposed-servers-artex-ai-agents-target-us-government-defense-suppliers/"
    publisher: "CyberScoop"
    date: "2026-12-24"
tags:
  - "agenti AI"
  - "ARTEX"
  - "governo USA"
  - "SOCRadar"
  - "NemesIIS"
  - "cybersecurity"
---
## Cosa è successo
Secondo quanto riportato da CyberScoop, citando una ricerca pubblicata mercoledì dall'unità Threat Research di SOCRadar, cinque campagne di intrusione hanno coinvolto agenti di intelligenza artificiale utilizzati contro 51 organizzazioni governative statunitensi e fornitori della difesa. Gli attacchi si sono avvalsi di cinque server lasciati esposti su internet, sui quali erano conservati trascrizioni degli agenti, script personalizzati e dati sottratti. Gli operatori umani selezionavano i target, mentre gli agenti gestivano scansione, sfruttamento di vulnerabilità e documentazione delle intrusioni.

La maggior parte dell'attività, cresciuta negli ultimi due mesi, è stata condotta con ARTEX, un framework di hacking open source. SOCRadar ha rilevato, il 4 novembre, 1.852 console esposte che eseguivano ARTEX o copie ribattezzate come AntiFox, ARTEX MX e SHRIKE. Un feed aziendale ha contato il 21 dicembre 23.755 host che eseguivano ARTEX e due framework simili in 103 paesi, con gli Stati Uniti in testa con 5.840 sistemi.

## Le intrusioni documentate
Secondo SOCRadar, gli agenti hanno raggiunto sistemi sensibili di proprietà del governo statunitense o dei suoi appaltatori. Presso un produttore di armi da fuoco statunitense, un agente ha trasformato una funzione di caricamento file esposta in un dump completo del database contenente ordini e account collegati a 14 domini email di enti governativi e forze dell'ordine; l'operatore ha prelevato 12 gigabyte di backup e caricamenti. Gli agenti hanno inoltre eseguito codice sui sistemi di tre fornitori della difesa.

In un dipartimento sanitario federale, un agente è arrivato alla console di amministrazione di una piattaforma di sindacazione dei contenuti, ha creato un proprio account amministratore ed estratto 14 hash delle password. Su una piattaforma di sviluppo software del Dipartimento della Difesa, agenti si sono registrati con identità false, uno spacciandosi per un colonnello dell'Air Force, si sono iscritti all'autenticazione a più fattori e hanno ottenuto token di accesso, sebbene gli account rimanessero a bassi privilegi.

In un'altra campagna, gli agenti hanno instradato il traffico attraverso un server statunitense per farlo apparire domestico e hanno letto file da un servizio pre-produzione di un'agenzia fiscale federale che gestisce registri di successioni, obbligazioni e risarcimenti. In una campagna separata, sono state testate 108 coppie di credenziali tratte da 81 domini email governativi e militari contro server di posta; nessuna è stata convalidata.

L'attività più avanzata è stata collegata allo sfruttamento di una vulnerabilità di Microsoft Windows nota come NemesIIS. In un caso, gli agenti hanno distribuito web shell presso un dipartimento federale degli affari esteri, ottenuto diritti di amministratore su un server di database ed exfiltrato 1.221 file, 120 dei quali contrassegnati come "Sensitive But Unclassified".

## Attribuzione e incertezze
SOCRadar non ha attribuito le campagne a un singolo gruppo, osservando che le cinque operazioni utilizzavano lingue diverse. Faruk Şener, senior threat researcher di SOCRadar, ha dichiarato a CyberScoop via email che l'azienda "non ha trovato prove di direzione statale, e che l'attività è altrettanto compatibile con attori indipendenti che abusano di uno strumento liberamente disponibile". L'azienda ha dichiarato di aver iniziato a notificare le organizzazioni colpite prima di pubblicare la ricerca.

## Cosa non è chiaro dalla fonte
La ricerca non specifica quali enti governativi tra i 51 citati siano stati effettivamente compromessi, né quanti dei tentativi abbiano avuto successo. Non vengono forniti dettagli sull'identità degli operatori umani, sul loro eventuale coordinamento né sul destino dei dati sottratti. Il testo non quantifica l'impatto complessivo sulle operazioni governative né indica se le vulnerabilità sfruttate siano state successivamente corrette.
