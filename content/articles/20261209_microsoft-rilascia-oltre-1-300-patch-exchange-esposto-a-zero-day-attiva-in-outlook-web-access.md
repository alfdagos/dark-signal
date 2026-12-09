---
title: "Microsoft rilascia oltre 1.300 patch, Exchange esposto a zero-day attiva in Outlook Web Access"
subtitle: "Il Patch Tuesday di dicembre 2026 include almeno 1.326 vulnerabilità, di cui 105 critiche. Attaccanti sfruttano un bug non corretto in Outlook Web Access per leggere e inviare email da Exchange Server."
category: "breach"
date: "2026-12-09"
publishedAt: "2026-12-09T08:15:38Z"
excerpt: "Microsoft ha rilasciato aggiornamenti per più di 1.300 falle di sicurezza, ma ha avvertito che una vulnerabilità zero-day in Outlook Web Access è già sotto sfruttamento attivo. Exchange Server 2016 e 2019 non riceveranno una correzione, secondo quanto riportato da Krebs on Security citando Ivanti."
coverImage: "assets/hardware.jpg"
imageAlt: "Immagine illustrativa di circuiti e componenti di un server"
sources:
  - title: "Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day"
    url: "https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/"
    publisher: "Krebs on Security"
    date: "2026-12-09"
tags:
  - "microsoft"
  - "exchange"
  - "zero-day"
  - "vulnerabilità"
  - "patch"
  - "sicurezza informatica"
---
## Cosa è successo e quali sistemi sono coinvolti

Microsoft ha rilasciato aggiornamenti per almeno 1.326 vulnerabilità in Windows e software correlati, il secondo Patch Tuesday più ampio mai registrato per l'azienda secondo quanto riportato da Krebs on Security. Di queste, 105 sono classificate come "critiche", ovvero sfruttabili da remoto per prendere il controllo di un sistema con poco o nessun intervento dell'utente.

Contestualmente, Microsoft ha comunicato domenica 6 dicembre che attaccanti stanno sfruttando una vulnerabilità zero-day non ancora corretta in Outlook Web Access (OWA), identificata come CVE-2026-145693. Secondo la ricostruzione di Krebs on Security, che cita Adam Barnett di Rapid7, un attaccante può inviare un'email contenente uno script malevolo a un server Exchange; se un utente visualizza l'email tramite Outlook sul web, l'attaccante può leggere o inviare posta per conto della vittima.

Chris Goettl, vicepresidente del product management di Ivanti, ha dichiarato a Krebs on Security che Microsoft ha riattivato la mitigazione temporanea già usata per una precedente zero-day di Exchange a luglio (CVE-2026-42897), senza fornire una data per una correzione definitiva. Goettl ha elencato effetti collaterali noti: la stampa dei calendari da Outlook Web Access smette di funzionare, le immagini inline potrebbero non visualizzarsi, i calendari pubblicati potrebbero restituire un errore HTTP 500 e il controllo di integrità OWACalendar.Proxy potrebbe risultare non integro. Ha inoltre osservato che gli amministratori erano stati invitati a rimuovere quella mitigazione dopo l'aggiornamento di luglio, e che una mitigazione bloccata non si riattiva da sola. Il primo passo, secondo Goettl, è verificare lo stato della mitigazione su ogni server.

Secondo quanto riportato da Krebs on Security citando Goettl, Exchange Server 2016 e 2019 non riceveranno una correzione e Microsoft consiglia di considerarli permanentemente vulnerabili.

## Le conseguenze documentate per amministratori e organizzazioni

Per le organizzazioni che utilizzano Exchange Server, la situazione richiede un intervento immediato: verificare se la mitigazione temporanea è attiva su ciascun server, tenendo conto che le versioni 2016 e 2019 non saranno corrette. Gli effetti collaterali della mitigazione possono compromettere funzionalità di calendario e visualizzazione delle immagini in Outlook Web Access.

Microsoft ha anche rilasciato una correzione per CVE-2026-139934, una vulnerabilità di Azure API Management con punteggio CVSS 9.8 che veniva sfruttata attivamente. Secondo la fonte, gli attaccanti hanno utilizzato il difetto per rubare credenziali API, che le organizzazioni interessate devono ruotare.

Infine, SANS Internet Storm Center segnala CVE-2026-145705, denominata "iisbleed", che semplifica l'ottenimento di segreti come file web.config da server Microsoft IIS. Krebs on Security riporta che SANS ha pubblicato un elenco cliccabile di tutti gli aggiornamenti Microsoft rilasciati, indicizzati per gravità.

Microsoft ha attribuito l'aumento del numero di patch agli avanzamenti dell'intelligenza artificiale. Satnam Narang, senior staff researcher engineer di Tenable, ha dichiarato che, se il ritmo degli ultimi mesi continua (circa 1.269 CVE al mese), nel 2027 potrebbero essere corrette tra 12.000 e 15.000 CVE. Narang ha tuttavia precisato che il numero effettivo di CVE che impattano la maggior parte delle organizzazioni rimane più piccolo rispetto al totale. Si tratta di una previsione attribuita alla fonte citata, non di un dato verificato indipendentemente.

## Cosa la fonte non chiarisce o non quantifica

Krebs on Security non indica quante organizzazioni siano colpite dallo sfruttamento attivo della zero-day di Outlook Web Access, né fornisce dettagli sull'identità o le motivazioni degli attaccanti. L'articolo non quantifica quante credenziali API siano state rubate tramite la vulnerabilità di Azure API Management, né quanti server IIS siano esposti al difetto "iisbleed". Non viene inoltre verificato in modo indipendente il collegamento tra intelligenza artificiale e aumento delle patch, né vengono forniti dati sull'effettiva sfruttabilità reale di tutte le 1.326 vulnerabilità corrette.
