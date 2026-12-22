---
title: "Ivanti sospende tutti gli ambienti cloud ITSM dopo un attacco informatico basato sull'IA"
subtitle: "L'interruzione è scattata il 21 dicembre. Microsoft collega al gruppo Storm-3429 l'uso di credenziali rubate su Entra ID in una campagna mirata a clienti Ivanti."
category: "breach"
date: "2026-12-22"
publishedAt: "2026-12-22T11:54:01Z"
excerpt: "Ivanti ha disattivato tutti gli ambienti cloud del suo servizio IT Service Management dopo un attacco che ha colpito inizialmente la regione di Washington. Microsoft attribuisce al gruppo Storm-3429 l'uso di credenziali rubate per accedere a tenant Entra ID e caselle di posta di clienti Ivanti."
coverImage: "assets/covers/Corridoio_Server.jpeg"
imageAlt: "Immagine illustrativa di un tecnico che cammina in un corridoio di armadi di rete con fasci di cavi gialli e blu"
sources:
  - title: "Ivanti shuts down ITSM cloud services after AI-driven cyberattack"
    url: "https://www.bleepingcomputer.com/news/security/ivanti-suspends-itsm-cloud-environments-after-ai-powered-cyberattack/"
    publisher: "BleepingComputer"
    date: "2026-12-22"
tags:
  - "Ivanti"
  - "attacco informatico"
  - "IA"
  - "Entra ID"
  - "cloud"
  - "CISA"
---
## Cosa è successo e chi è coinvolto

Ivanti ha sospeso tutti gli ambienti cloud del suo servizio IT Service Management (ITSM) lunedì 21 dicembre 2026. L'interruzione segue un attacco informatico che l'azienda descrive come basato sull'intelligenza artificiale, rilevato inizialmente giovedì nella regione dati di Washington (WAZ). Secondo quanto riportato da BleepingComputer, l'attività sospetta si è estesa ad altri ambienti intorno al 20 dicembre, spingendo Ivanti a disattivare tutti gli ambienti cloud ITSM mentre l'indagine di sicurezza prosegue.

L'azienda ha dichiarato di aver osservato attività di accesso sospetta inizialmente proveniente da Hong Kong, Cina e Singapore, pur avvertendo che l'attaccante potrebbe spostarsi su altre regioni. Ivanti ha comunicato di essere a conoscenza di un numero limitato di clienti i cui dati potrebbero essere stati compromessi e di averli contattati direttamente. Al momento non ha evidenza che i dati di altri clienti siano stati colpiti.

## Come gli attaccanti hanno operato

Secondo Ivanti, gli attaccanti hanno usato strumenti di intelligenza artificiale come il framework di penetration testing ARTEX per abusare delle funzionalità legittime del servizio ITSM. L'azienda precisa che l'incidente è isolato al servizio ITSM, ospitato nel proprio ambiente cloud, e che la base di codice ITSM non è condivisa con gli altri prodotti Ivanti. Gli ambienti CI/CD e il codice sorgente dei prodotti risultano separati.

Parallelamente, Microsoft ha collegato una campagna mirata ai principali di servizio e alle integrazioni applicative creati nei tenant Microsoft Entra ID di clienti Ivanti al gruppo di minacce che monitora come Storm-3429. Microsoft riferisce che, dal 19 dicembre, gli attaccanti hanno usato credenziali di applicazione rubate per accedere a Microsoft Graph, svolgere ricognizione, cercare nelle caselle di posta e stabilire accessi persistenti. L'attività avrebbe fatto ricorso a un framework offensivo agentico (AOF) per automatizzare l'attacco.

## Contesto e limiti delle informazioni

L'episodio si inserisce in una serie di avvisi pubblici recenti. Il CISA ha segnalato l'uso di strumenti di intelligenza artificiale da parte di attori minacciosi contro agenzie federali statunitensi. L'FBI, in un avviso FLASH di novembre, ha indicato che il framework ARTEX viene usato per automatizzare attacchi informatici a livello globale. Autorità del Regno Unito, Canada, Google e Microsoft hanno segnalato un aumento degli attacchi informatici abilitati dall'IA. Alcune violazioni alla CIA, all'ODNI, alla National Geospatial-Intelligence Agency e al Dipartimento di Giustizia statunitense sono state collegate ad attacchi basati su ARTEX.

Ivanti ha affermato di non ritenere che l'incidente coinvolga uno zero-day, ma ha ricordato di aver corretto all'inizio di questo mese una vulnerabilità di massima gravità nel servizio ITSM che consente l'esecuzione di codice da remoto. L'azienda ha invitato i clienti a disattivare la funzionalità Utente Anonimo e ha condiviso indicatori di compromesso per aiutare i team di sicurezza a rilevare e contenere l'attività malevola. Non è stata fornita una stima sui tempi di ripristino.

## Cosa non è chiaro dalla fonte

La fonte non specifica quanti clienti siano stati effettivamente colpiti, né quanti dati siano stati esfiltrati o modificati. Non documenta il legame diretto tra l'attacco agli ambienti cloud ITSM di Ivanti e l'uso delle credenziali Entra ID descritto da Microsoft, pur riportando entrambe le vicende. Non è chiaro se il framework ARTEX e il framework offensivo agentico menzionato da Microsoft siano lo stesso strumento o tecnologie distinte. Infine, non sono disponibili conferme indipendenti sulle attribuzioni di Microsoft o sulle dichiarazioni di Ivanti riguardo all'origine dell'attacco.

## Impatto sulle organizzazioni

Le organizzazioni che usano Ivanti ITSM cloud si trovano senza accesso al servizio a tempo indeterminato. Ivanti ha invitato i clienti a disattivare la funzionalità Utente Anonimo e ha condiviso indicatori di compromesso, ma non ha fornito una data di ripristino. L'assenza di una stima sui tempi espone le aziende e gli enti pubblici che dipendono da questa piattaforma a interruzioni operative prolungate.
