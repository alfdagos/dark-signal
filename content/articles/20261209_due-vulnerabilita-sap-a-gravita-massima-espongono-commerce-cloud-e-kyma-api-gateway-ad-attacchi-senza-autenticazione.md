---
title: "Due vulnerabilità SAP a gravità massima espongono Commerce Cloud e Kyma API Gateway ad attacchi senza autenticazione"
subtitle: "Le falle CVE-2026-120171 e CVE-2026-120164 permettono a utenti non autenticati di accedere a componenti interni e modificare record. CISA ha catalogato 14 difetti SAP sfruttati in natura dal 2021."
category: "breach"
date: "2026-12-09"
publishedAt: "2026-12-09T09:03:45Z"
excerpt: "SAP ha rilasciato patch per 24 vulnerabilità, incluse due classificate 10/10 che espongono piattaforme e-commerce e cloud a attacchi senza autenticazione."
coverImage: "assets/hardware.jpg"
imageAlt: "Immagine illustrativa di circuiti e componenti di un server"
sources:
  - title: "SAP patches max severity flaws in Commerce Cloud, API Gateway"
    url: "https://www.bleepingcomputer.com/news/security/sap-patches-max-severity-flaws-in-commerce-cloud-api-gateway/"
    publisher: "BleepingComputer"
    date: "2026-12-09"
tags:
  - "SAP"
  - "vulnerabilità"
  - "cloud"
  - "sicurezza informatica"
  - "CISA"
  - "e-commerce"
---
## Cosa è successo

Il 9 dicembre 2026 SAP ha rilasciato gli aggiornamenti di sicurezza di dicembre, che includono patch per 24 vulnerabilità. Due di esse presentano gravità massima, punteggio 10/10 sulla scala CVSS, e riguardano la piattaforma Commerce Cloud e il modulo Kyma API Gateway della piattaforma cloud Business Technology Platform (BTP), secondo quanto riportato da BleepingComputer.

La falla CVE-2026-120171 colpisce Commerce Cloud. Secondo l'avviso del National Vulnerability Database del NIST citato da BleepingComputer, il problema deriva da una configurazione che consente a un attore minaccioso di accedere a componenti interni. Un attaccante non autenticato potrebbe eseguire operazioni non autorizzate, inclusa la modifica di contenuti, con impatto elevato su riservatezza, integrità e disponibilità dell'applicazione.

La falla CVE-2026-120164 riguarda Kyma API Gateway, un modulo Kubernetes usato per esporre in modo sicuro i carichi di lavoro dei microservizi. La vulnerabilità è una debolezza di autorizzazione che si verifica quando le regole API si sovrappongono, rendendo accessibili senza autenticazione rotte interne. Un attaccante non autenticato potrebbe inviare richieste costruite ad hoc per raggiungere funzionalità protette, leggere dati sensibili del backend e modificare record. L'impatto è elevato su riservatezza e integrità, senza effetti sulla disponibilità.

SAP ha dichiarato che entrambi i difetti possono essere sfruttati con attacchi a bassa complessità e senza interazione dell'utente.

## Contesto e precedenti

Commerce Cloud, precedentemente noto come SAP Hybris, è utilizzato da marchi globali e grandi retailer per gestire i negozi online. Kyma API Gateway fa parte di BTP, la piattaforma cloud-as-a-service di SAP. SAP è un'azienda tedesca che serve 99 delle 100 maggiori aziende al mondo e ha riportato ricavi superiori a 36 miliardi di euro nell'esercizio fiscale 2025.

Le due falle di dicembre si inseriscono in una serie di vulnerabilità a gravità massima corrette da SAP negli ultimi mesi. BleepingComputer ricorda che ad agosto è stata corretta CVE-2026-58231 in Commerce Cloud, segnalata come attivamente sfruttata pochi giorni dopo il rilascio della patch. A settembre e ottobre sono state corrette altre due falle a gravità massima: un difetto di corruzione della memoria nel kernel SAP (CVE-2026-44756, denominato OVERPASS) e una vulnerabilità OAuth2 SSRF che colpisce applicazioni multi-tenant su BTP (CVE-2026-89111). A novembre sono state corrette altre quattro vulnerabilità, tra cui due difetti di corruzione della memoria (ICM2SHELL) e un'esecuzione di codice da remoto senza autenticazione (PROXYGATE).

L'agenzia statunitense CISA ha etichettato 14 difetti di sicurezza SAP come sfruttati in natura dal novembre 2021; tre di questi sono stati abusati in attacchi ransomware.

Sempre martedì, SAP ha affrontato cinque falle di gravità critica tra iniezione di codice, corruzione della memoria e validazione impropria dei certificati in Web Dispatcher, Commerce Cloud, SAP HANA, Cloud SDK per JavaScript OpenAPI Generator e SEEBURGER BIS.

## Cosa non è chiaro dalla fonte

L'articolo di BleepingComputer non specifica quanti clienti o sistemi siano potenzialmente esposti, né se le due vulnerabilità di dicembre siano già state sfruttate in attacchi reali. Non sono riportate dichiarazioni di aziende utilizzatrici di Commerce Cloud o Kyma, né dettagli sui tempi di diffusione delle patch o sulla percentuale di adozione. La fonte non quantifica inoltre l'impatto economico potenziale dei difetti né indica se esistano indicatori di compromesso pubblici.

## Conseguenze pratiche

Le organizzazioni che usano Commerce Cloud per le vendite online o Kyma API Gateway per esporre microservizi su BTP dovrebbero applicare gli aggiornamenti di sicurezza di dicembre. Poiché gli attacchi non richiedono autenticazione né interazione dell'utente, i sistemi non patchati raggiungibili dalla rete possono essere esposti in modo immediato.
